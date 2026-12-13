import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import { authOptions } from '@/lib/admin-auth';
import { CatalogDataError } from '@/lib/admin-data';
import { GitHubDataError } from '@/lib/github-data';
import type { AdminRole } from '@/lib/admin-types';

export class AdminAccessError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'AdminAccessError';
  }
}

export async function requireAdminRole(
  allowedRoles: AdminRole[] = ['owner', 'price_editor'],
) {
  const session = await getServerSession(authOptions);
  const role = session?.user?.role;
  if (!role || !allowedRoles.includes(role)) {
    throw new AdminAccessError('Please sign in to continue.', 401);
  }
  return { role, email: session.user.email ?? '' };
}

export function assertSameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) {
    throw new AdminAccessError(
      'This request could not be verified. Reload the page and try again.',
      403,
    );
  }
  let requestOrigin: string;
  try {
    requestOrigin = new URL(request.url).origin;
    if (new URL(origin).origin !== requestOrigin) {
      throw new AdminAccessError(
        'This request could not be verified. Reload the page and try again.',
        403,
      );
    }
  } catch (error) {
    if (error instanceof AdminAccessError) {
      throw error;
    }
    throw new AdminAccessError(
      'This request could not be verified. Reload the page and try again.',
      403,
    );
  }

  const fetchSite = request.headers.get('sec-fetch-site');
  if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none') {
    throw new AdminAccessError(
      'This request could not be verified. Reload the page and try again.',
      403,
    );
  }
}

export async function readJsonBody(request: Request): Promise<unknown> {
  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (contentLength > 256_000) {
    throw new CatalogDataError('The submitted data is too large.');
  }
  try {
    return await request.json();
  } catch (error) {
    if (error instanceof SyntaxError || error instanceof TypeError) {
      throw new CatalogDataError('The request body must be valid JSON.');
    }
    throw error;
  }
}

export function adminJson(
  body: unknown,
  status = 200,
): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: {
      'Cache-Control': 'private, no-store, max-age=0',
      Pragma: 'no-cache',
    },
  });
}

export function adminErrorResponse(error: unknown) {
  if (error instanceof AdminAccessError) {
    return adminJson({ error: error.message }, error.status);
  }
  if (error instanceof CatalogDataError) {
    return adminJson({ error: error.message }, 400);
  }
  if (error instanceof GitHubDataError) {
    return adminJson(
      { error: error.message, code: error.code },
      error.status,
    );
  }
  console.error('Unexpected admin API error:', error);
  return adminJson(
    { error: 'An unexpected error occurred. No changes were confirmed.' },
    500,
  );
}
