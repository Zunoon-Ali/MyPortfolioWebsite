import nodemailer from 'nodemailer';

export async function sendOtpEmail(to: string, code: string, purpose: '2fa' | 'reset') {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM || user;

  if (!user || !pass) {
    throw new Error('SMTP credentials are not configured.');
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const subject = purpose === '2fa'
    ? 'Your Portfolio CMS 2FA Verification Code'
    : 'Your Portfolio CMS Password Reset Code';

  const text = purpose === '2fa'
    ? `Your 2FA verification code is: ${code}\n\nThis code expires in 10 minutes.`
    : `Your password reset code is: ${code}\n\nThis code expires in 10 minutes.`;

  await transporter.sendMail({
    from,
    to,
    subject,
    text,
    html: `<div style="font-family:sans-serif;padding:24px;background:#132337;color:#f1ede5;border-radius:12px;">
      <h2 style="color:#d88948;margin:0 0 12px;">Portfolio CMS</h2>
      <p style="margin:0 0 16px;">${purpose === '2fa' ? 'Use this 2FA code to complete your sign-in:' : 'Use this code to reset your password:'}</p>
      <div style="font-size:28px;font-weight:700;letter-spacing:6px;padding:14px 20px;background:#192d45;border:1px solid rgba(241,237,229,0.2);border-radius:8px;display:inline-block;">${code}</div>
      <p style="margin:16px 0 0;font-size:12px;opacity:0.7;">This code expires in 10 minutes.</p>
    </div>`,
  });
}
