import {
  applyCatalogOperation,
  getCatalogKeyForOperation,
  parseCatalogSource,
  replaceCatalogArray,
  type AdminCatalog,
} from '@/lib/admin-data';
import type { AdminRole } from '@/lib/admin-types';

const DATA_FILE_PATH = 'lib/data.ts';
const GITHUB_API_VERSION = '2026-03-10';

type GitHubFile = {
  content: string;
  sha: string;
  encoding: string;
};

type GitHubCommit = {
  sha: string;
  html_url: string;
  commit: { message: string };
};

export type GitHubDataErrorCode =
  | 'CONFIGURATION'
  | 'AUTHENTICATION'
  | 'RATE_LIMIT'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'INVALID_RESPONSE'
  | 'UPSTREAM'
  | 'NETWORK';

export class GitHubDataError extends Error {
  constructor(
    message: string,
    readonly code: GitHubDataErrorCode,
    readonly status = 502,
  ) {
    super(message);
    this.name = 'GitHubDataError';
  }
}

type GitHubConfig = {
  token: string;
  owner: string;
  repo: string;
  branch: string;
};

type RemoteCatalog = {
  catalog: AdminCatalog;
  sha: string;
  source: string;
};

type CommitResult = {
  status: 'committed' | 'duplicate' | 'unchanged';
  revision: string;
  commitSha?: string;
  url?: string;
  catalog: AdminCatalog;
};

function getConfig(): GitHubConfig {
  const { GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO, GITHUB_BRANCH } = process.env;
  if (!GITHUB_TOKEN || !GITHUB_OWNER || !GITHUB_REPO || !GITHUB_BRANCH) {
    throw new GitHubDataError(
      'GitHub integration is not configured on the server.',
      'CONFIGURATION',
      503,
    );
  }
  return {
    token: GITHUB_TOKEN,
    owner: GITHUB_OWNER,
    repo: GITHUB_REPO,
    branch: GITHUB_BRANCH,
  };
}

function contentsUrl(config: GitHubConfig) {
  const owner = encodeURIComponent(config.owner);
  const repo = encodeURIComponent(config.repo);
  const path = DATA_FILE_PATH.split('/').map(encodeURIComponent).join('/');
  return `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
}

function githubHeaders(config: GitHubConfig): HeadersInit {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${config.token}`,
    'X-GitHub-Api-Version': GITHUB_API_VERSION,
    'Content-Type': 'application/json',
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

async function responseJson(response: Response): Promise<unknown> {
  const text = await response.text();
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new GitHubDataError(
      'GitHub returned an unreadable response.',
      'INVALID_RESPONSE',
      502,
    );
  }
}

function getGitHubMessage(value: unknown) {
  if (isRecord(value) && typeof value.message === 'string') {
    return value.message;
  }
  return 'GitHub returned an error.';
}

function mapGitHubError(response: Response, body: unknown): GitHubDataError {
  const remaining = response.headers.get('x-ratelimit-remaining');
  if (
    response.status === 429 ||
    (response.status === 403 && remaining === '0')
  ) {
    const reset = response.headers.get('x-ratelimit-reset');
    const retryAt =
      reset && Number.isFinite(Number(reset))
        ? new Date(Number(reset) * 1000).toLocaleTimeString()
        : undefined;
    return new GitHubDataError(
      retryAt
        ? `GitHub rate limit reached. Try again after ${retryAt}.`
        : 'GitHub rate limit reached. Please try again later.',
      'RATE_LIMIT',
      429,
    );
  }
  if (response.status === 401 || response.status === 403) {
    return new GitHubDataError(
      'GitHub rejected the server credentials or repository permissions.',
      'AUTHENTICATION',
      502,
    );
  }
  if (response.status === 404) {
    return new GitHubDataError(
      'The configured repository, branch, or lib/data.ts file was not found.',
      'NOT_FOUND',
      502,
    );
  }
  if (response.status === 409 || response.status === 422) {
    return new GitHubDataError(
      'The GitHub file changed before this update could be saved.',
      'CONFLICT',
      409,
    );
  }
  return new GitHubDataError(
    getGitHubMessage(body),
    'UPSTREAM',
    502,
  );
}

async function requestGitHub(
  url: string,
  config: GitHubConfig,
  init?: RequestInit,
) {
  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      headers: { ...githubHeaders(config), ...init?.headers },
      cache: 'no-store',
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new GitHubDataError(
        'Could not connect to GitHub. Check the network and try again.',
        'NETWORK',
        502,
      );
    }
    throw error;
  }

  const body = await responseJson(response);
  if (!response.ok) {
    throw mapGitHubError(response, body);
  }
  return body;
}

function decodeFile(body: unknown): GitHubFile {
  if (
    !isRecord(body) ||
    typeof body.content !== 'string' ||
    typeof body.sha !== 'string' ||
    body.encoding !== 'base64'
  ) {
    throw new GitHubDataError(
      'GitHub returned an unexpected response for lib/data.ts.',
      'INVALID_RESPONSE',
      502,
    );
  }
  return {
    content: Buffer.from(body.content.replace(/\s/g, ''), 'base64').toString(
      'utf8',
    ),
    sha: body.sha,
    encoding: body.encoding,
  };
}

async function readRemoteFile(config: GitHubConfig): Promise<RemoteCatalog> {
  const url = new URL(contentsUrl(config));
  url.searchParams.set('ref', config.branch);
  const body = await requestGitHub(url.toString(), config);
  const file = decodeFile(body);
  try {
    return {
      catalog: parseCatalogSource(file.content),
      sha: file.sha,
      source: file.content,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw new GitHubDataError(
        `Could not safely read lib/data.ts: ${error.message}`,
        'INVALID_RESPONSE',
        502,
      );
    }
    throw error;
  }
}

export async function getGitHubCatalog(role: AdminRole) {
  const config = getConfig();
  const { catalog, sha } = await readRemoteFile(config);
  return {
    ...(role === 'owner'
      ? catalog
      : { products: catalog.products }),
    sha,
  };
}

function isGitHubCommit(value: unknown): value is GitHubCommit {
  return (
    isRecord(value) &&
    typeof value.sha === 'string' &&
    typeof value.html_url === 'string' &&
    isRecord(value.commit) &&
    typeof value.commit.message === 'string'
  );
}

async function findRequestCommit(
  config: GitHubConfig,
  requestId: string,
): Promise<GitHubCommit | undefined> {
  const url = new URL(
    `https://api.github.com/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}/commits`,
  );
  url.searchParams.set('path', DATA_FILE_PATH);
  url.searchParams.set('sha', config.branch);
  url.searchParams.set('per_page', '100');
  const body = await requestGitHub(url.toString(), config);
  if (!Array.isArray(body)) {
    throw new GitHubDataError(
      'GitHub returned an unexpected commit history response.',
      'INVALID_RESPONSE',
      502,
    );
  }
  return body.find(
    (commit): commit is GitHubCommit =>
      isGitHubCommit(commit) &&
      commit.commit.message.includes(`Admin-Request-Id: ${requestId}`),
  );
}

function validateRequestId(requestId: string) {
  if (!/^[a-zA-Z0-9-]{16,80}$/.test(requestId)) {
    throw new GitHubDataError(
      'The save request ID is invalid. Refresh and try again.',
      'UPSTREAM',
      400,
    );
  }
}

export async function saveGitHubCatalogOperation({
  expectedSha,
  operation,
  requestId,
  role,
}: {
  expectedSha: string;
  operation: unknown;
  requestId: string;
  role: AdminRole;
}): Promise<CommitResult> {
  validateRequestId(requestId);
  const config = getConfig();
  const remote = await readRemoteFile(config);

  if (remote.sha !== expectedSha) {
    const existingCommit = await findRequestCommit(config, requestId);
    if (existingCommit) {
      return {
        status: 'duplicate',
        revision: remote.sha,
        commitSha: existingCommit.sha,
        url: existingCommit.html_url,
        catalog: remote.catalog,
      };
    }
    throw new GitHubDataError(
      'The catalog changed in GitHub since you opened it. Refresh the dashboard and retry your edit.',
      'CONFLICT',
      409,
    );
  }

  const key = getCatalogKeyForOperation(operation);
  const updatedCatalog = applyCatalogOperation(remote.catalog, operation, role);
  if (
    JSON.stringify(remote.catalog[key]) ===
    JSON.stringify(updatedCatalog[key])
  ) {
    return {
      status: 'unchanged',
      revision: remote.sha,
      catalog: remote.catalog,
    };
  }

  const updatedSource = replaceCatalogArray(
    remote.source,
    key,
    updatedCatalog,
  );
  const value = isRecord(operation) ? operation : {};
  const action =
    typeof value.action === 'string' ? value.action : 'update';
  const entity =
    typeof value.entity === 'string' ? value.entity : 'catalog';
  const responseUrl = contentsUrl(config);
  let body: unknown;
  try {
    body = await requestGitHub(responseUrl, config, {
      method: 'PUT',
      body: JSON.stringify({
        message: `Admin ${action} ${entity}\n\nAdmin-Request-Id: ${requestId}`,
        content: Buffer.from(updatedSource, 'utf8').toString('base64'),
        sha: remote.sha,
        branch: config.branch,
      }),
    });
  } catch (error) {
    if (error instanceof GitHubDataError && error.code === 'CONFLICT') {
      const existingCommit = await findRequestCommit(config, requestId);
      if (existingCommit) {
        const latest = await readRemoteFile(config);
        return {
          status: 'duplicate',
          revision: latest.sha,
          commitSha: existingCommit.sha,
          url: existingCommit.html_url,
          catalog: latest.catalog,
        };
      }
    }
    throw error;
  }

  if (!isRecord(body) || !isRecord(body.commit) || !isRecord(body.content)) {
    throw new GitHubDataError(
      'GitHub saved the update but returned no commit information.',
      'INVALID_RESPONSE',
      502,
    );
  }
  const commit = body.commit;
  const content = body.content;
  if (
    typeof commit.sha !== 'string' ||
    typeof commit.html_url !== 'string' ||
    typeof content.sha !== 'string'
  ) {
    throw new GitHubDataError(
      'GitHub saved the update but returned invalid commit information.',
      'INVALID_RESPONSE',
      502,
    );
  }
  return {
    status: 'committed',
    revision: content.sha,
    commitSha: commit.sha,
    url: commit.html_url,
    catalog: updatedCatalog,
  };
}
