import { randomInt } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { and, desc, eq, gt } from 'drizzle-orm';
import { db } from '@/lib/db';
import { sendOtpEmail } from '@/lib/mailer';
import { hashPassword } from '@/lib/passwordHash';
import { adminUsers, otpCodes } from '@/lib/schema';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as { email?: string };
  const email = String(body.email ?? '').trim().toLowerCase();
  if (!email) {
    return NextResponse.json({ error: 'Email is required.' }, { status: 400 });
  }

  const [user] = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  if (!user || !user.isAllowed) {
    return NextResponse.json({ error: 'Access denied. Email is not authorized.' }, { status: 403 });
  }

  const code = String(randomInt(100000, 999999));
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await db.insert(otpCodes).values({ email, code, purpose: 'reset', expiresAt });

  try {
    await sendOtpEmail(email, code, 'reset');
  } catch (err) {
    console.error('SMTP reset send failed:', err);
    return NextResponse.json({ error: 'Failed to send reset OTP email.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

export async function PUT(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as { email?: string; otp?: string; newPassword?: string };
  const email = String(body.email ?? '').trim().toLowerCase();
  const otp = String(body.otp ?? '').trim();
  const newPassword = String(body.newPassword ?? '');

  if (!email || !otp || newPassword.length < 8) {
    return NextResponse.json({ error: 'Email, OTP, and a password (min 8 chars) are required.' }, { status: 400 });
  }

  const [validOtp] = await db
    .select()
    .from(otpCodes)
    .where(
      and(
        eq(otpCodes.email, email),
        eq(otpCodes.purpose, 'reset'),
        eq(otpCodes.code, otp),
        eq(otpCodes.used, false),
        gt(otpCodes.expiresAt, new Date())
      )
    )
    .orderBy(desc(otpCodes.createdAt))
    .limit(1);

  if (!validOtp) {
    return NextResponse.json({ error: 'Invalid or expired reset code.' }, { status: 401 });
  }

  await db.update(otpCodes).set({ used: true }).where(eq(otpCodes.id, validOtp.id));
  await db
    .update(adminUsers)
    .set({ passwordHash: hashPassword(newPassword), updatedAt: new Date() })
    .where(eq(adminUsers.email, email));

  return NextResponse.json({ ok: true });
}
