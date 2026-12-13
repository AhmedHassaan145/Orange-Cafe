import {
  adminErrorResponse,
  adminJson,
  assertSameOrigin,
  readJsonBody,
  requireAdminRole,
} from '@/lib/admin-api';
import { CatalogDataError } from '@/lib/admin-data';
import {
  getGitHubCatalog,
  saveGitHubCatalogOperation,
} from '@/lib/github-data';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function GET() {
  try {
    const { role } = await requireAdminRole();
    return adminJson(await getGitHubCatalog(role));
  } catch (error) {
    return adminErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const { role } = await requireAdminRole();
    const body = await readJsonBody(request);
    if (!isRecord(body)) {
      throw new CatalogDataError('A valid save request is required.');
    }
    const { expectedSha, operation, requestId } = body;
    if (
      typeof expectedSha !== 'string' ||
      !/^[a-f0-9]{40}$/i.test(expectedSha) ||
      typeof requestId !== 'string'
    ) {
      throw new CatalogDataError(
        'The catalog revision or request ID is invalid. Refresh and retry.',
      );
    }

    const result = await saveGitHubCatalogOperation({
      expectedSha,
      operation,
      requestId,
      role,
    });
    return adminJson({
      status: result.status,
      sha: result.revision,
      commitSha: result.commitSha,
      commitUrl: result.url,
      ...(role === 'owner'
        ? {
            categories: result.catalog.categories,
            products: result.catalog.products,
            branches: result.catalog.branches,
          }
        : { products: result.catalog.products }),
    });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
