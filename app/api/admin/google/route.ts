import { NextRequest, NextResponse } from 'next/server';
import { getSiteOrigin } from '@/lib/siteOrigin';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const clientId = process.env.AUTH_GOOGLE_ID;
  if (!clientId) {
    return NextResponse.json({ error: 'Google OAuth is not configured.' }, { status: 500 });
  }

  const origin = getSiteOrigin(request.nextUrl.origin);
  const redirectUri = `${origin}/api/admin/google/callback`;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    prompt: 'select_account',
  });

  return NextResponse.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
}
