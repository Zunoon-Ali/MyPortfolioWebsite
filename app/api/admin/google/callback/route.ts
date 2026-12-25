import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { createAdminSession, getAdminSessionSecret } from '@/lib/adminAuth';
import { db } from '@/lib/db';
import { adminUsers } from '@/lib/schema';
import { getSiteOrigin } from '@/lib/siteOrigin';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code');
  const origin = getSiteOrigin(request.nextUrl.origin);
  if (!code) {
    return NextResponse.redirect(`${origin}/admin?error=google_cancelled`);
  }

  const clientId = process.env.AUTH_GOOGLE_ID;
  const clientSecret = process.env.AUTH_GOOGLE_SECRET;
  if (!clientId || !clientSecret) {
    return NextResponse.redirect(`${origin}/admin?error=google_not_configured`);
  }

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: `${origin}/api/admin/google/callback`,
      grant_type: 'authorization_code',
    }),
  });

  if (!tokenRes.ok) {
    return NextResponse.redirect(`${origin}/admin?error=google_token_failed`);
  }

  const tokenData = (await tokenRes.json()) as { access_token?: string };
  if (!tokenData.access_token) {
    return NextResponse.redirect(`${origin}/admin?error=google_no_token`);
  }

  const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });
  const userInfo = (await userRes.json().catch(() => ({}))) as { email?: string; verified_email?: boolean };
  const email = String(userInfo.email ?? '').trim().toLowerCase();

  if (!email || !userInfo.verified_email) {
    return NextResponse.redirect(`${origin}/admin?error=google_unverified_email`);
  }

  const [allowedUser] = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  if (!allowedUser || !allowedUser.isAllowed) {
    return NextResponse.redirect(`${origin}/admin?error=unauthorized_email`);
  }

  const secret = getAdminSessionSecret();
  if (!secret) return NextResponse.redirect(`${origin}/admin?error=google_not_configured`);
  const response = NextResponse.redirect(`${origin}/admin`);
  response.cookies.set('portfolio-admin', createAdminSession(secret), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 8,
  });
  return response;
}
