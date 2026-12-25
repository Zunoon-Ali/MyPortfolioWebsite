import { randomInt } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { and, desc, eq, gt } from 'drizzle-orm';
import { createAdminSession, getAdminSessionSecret } from '@/lib/adminAuth';
import { db } from '@/lib/db';
import { sendOtpEmail } from '@/lib/mailer';
import { verifyPassword } from '@/lib/passwordHash';
import { adminUsers, otpCodes } from '@/lib/schema';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as { email?: string; password?: string; otp?: string };
  const email = String(body.email ?? '').trim().toLowerCase();

  if (!email) {
    return NextResponse.json({ error: 'Email is required.' }, { status: 400 });
  }

  const [user] = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  if (!user || !user.isAllowed) {
    return NextResponse.json({ error: 'Access denied. Email is not authorized.' }, { status: 403 });
  }

  // Step 2: Verify 2FA OTP
  if (body.otp) {
    const code = String(body.otp).trim();
    const [validOtp] = await db
      .select()
      .from(otpCodes)
      .where(
        and(
          eq(otpCodes.email, email),
          eq(otpCodes.purpose, '2fa'),
          eq(otpCodes.code, code),
          eq(otpCodes.used, false),
          gt(otpCodes.expiresAt, new Date())
        )
      )
      .orderBy(desc(otpCodes.createdAt))
      .limit(1);

    if (!validOtp) {
      return NextResponse.json({ error: 'Invalid or expired 2FA code.' }, { status: 401 });
    }

    await db.update(otpCodes).set({ used: true }).where(eq(otpCodes.id, validOtp.id));

    const secret = getAdminSessionSecret();
    if (!secret) return NextResponse.json({ error: 'Admin session secret is not configured.' }, { status: 500 });
    const response = NextResponse.json({ ok: true, email });
    response.cookies.set('portfolio-admin', createAdminSession(secret), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 8,
    });
    return response;
  }

  // Step 1: Verify password & send 2FA OTP via SMTP
  const password = String(body.password ?? '');
  if (!password || !verifyPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  }

  const code = String(randomInt(100000, 999999));
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await db.insert(otpCodes).values({ email, code, purpose: '2fa', expiresAt });

  try {
    await sendOtpEmail(email, code, '2fa');
  } catch (err) {
    console.error('SMTP 2FA send failed:', err);
    return NextResponse.json({ error: 'Failed to send 2FA email. Check SMTP settings.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true, requiresOtp: true, email });
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete('portfolio-admin');
  return response;
}
