import {
  adminErrorResponse,
  adminJson,
  requireAdminRole,
} from '@/lib/admin-api';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getDeploymentStatus(state: string) {
  if (state === 'READY') {
    return 'successful';
  }
  if (state === 'ERROR' || state === 'CANCELED') {
    return 'failed';
  }
  return 'in_progress';
}

export async function GET(request: Request) {
  try {
    await requireAdminRole();
    const { searchParams } = new URL(request.url);
    const sha = searchParams.get('sha');
    if (!sha || !/^[a-f0-9]{40}$/i.test(sha)) {
      return adminJson({ status: 'unavailable', message: 'Invalid commit SHA.' }, 400);
    }

    const { VERCEL_API_TOKEN, VERCEL_PROJECT_ID, VERCEL_TEAM_ID } = process.env;
    if (!VERCEL_API_TOKEN || !VERCEL_PROJECT_ID) {
      return adminJson({
        status: 'unavailable',
        message:
          'Vercel status tracking is not configured. The GitHub commit was saved; check the Vercel dashboard for deployment status.',
      });
    }

    const url = new URL('https://api.vercel.com/v7/deployments');
    url.searchParams.set('projectId', VERCEL_PROJECT_ID);
    url.searchParams.set('sha', sha);
    url.searchParams.set('limit', '10');
    url.searchParams.set('target', 'production');
    if (VERCEL_TEAM_ID) {
      url.searchParams.set('teamId', VERCEL_TEAM_ID);
    }

    let response: Response;
    try {
      response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${VERCEL_API_TOKEN}`,
          Accept: 'application/json',
        },
        cache: 'no-store',
      });
    } catch (error) {
      if (error instanceof TypeError) {
        return adminJson({
          status: 'unavailable',
          message:
            'Could not reach Vercel to check deployment status. The GitHub commit remains saved.',
        });
      }
      throw error;
    }

    if (response.status === 401 || response.status === 403) {
      return adminJson({
        status: 'unavailable',
        message:
          'Vercel rejected the status-check token. The GitHub commit remains saved.',
      });
    }
    if (!response.ok) {
      return adminJson({
        status: 'unavailable',
        message:
          'Vercel status is temporarily unavailable. The GitHub commit remains saved.',
      });
    }

    const body: unknown = await response.json();
    if (!isRecord(body) || !Array.isArray(body.deployments)) {
      return adminJson({
        status: 'unavailable',
        message:
          'Vercel returned an unexpected status response. The GitHub commit remains saved.',
      });
    }
    const deployment = body.deployments.find((entry) => {
      if (!isRecord(entry)) {
        return false;
      }
      const source = entry.gitSource;
      return (
        entry.state === 'READY' ||
        entry.state === 'ERROR' ||
        entry.state === 'CANCELED' ||
        entry.state === 'BUILDING' ||
        entry.state === 'INITIALIZING' ||
        entry.state === 'QUEUED' ||
        entry.state === 'BLOCKED' ||
        isRecord(source)
      );
    });
    if (!isRecord(deployment) || typeof deployment.state !== 'string') {
      return adminJson({
        status: 'in_progress',
        message: 'Waiting for Vercel to register the deployment.',
      });
    }
    return adminJson({
      status: getDeploymentStatus(deployment.state),
      state: deployment.state,
      url:
        typeof deployment.url === 'string'
          ? `https://${deployment.url}`
          : undefined,
      inspectorUrl:
        typeof deployment.inspectorUrl === 'string'
          ? deployment.inspectorUrl
          : undefined,
      message:
        deployment.state === 'READY'
          ? 'The production deployment succeeded.'
          : deployment.state === 'ERROR'
            ? 'The GitHub commit was saved, but the Vercel deployment failed.'
            : deployment.state === 'CANCELED'
              ? 'The GitHub commit was saved, but the Vercel deployment was canceled.'
              : 'Vercel is building the production deployment.',
    });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
