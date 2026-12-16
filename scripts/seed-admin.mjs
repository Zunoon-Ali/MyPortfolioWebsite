import 'dotenv/config';
import { neon } from '@neondatabase/serverless';
import { randomBytes, scryptSync } from 'node:crypto';

const sql = neon(process.env.DATABASE_URL);
const hashPassword = (pw) => {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${scryptSync(pw, salt, 64).toString('hex')}`;
};

const emails = ['bscs2312405@szabist.pk', 'zunnoon2006@gmail.com', 'zunoonalise@gmail.com'];
for (const email of emails) {
  const h = hashPassword('@Zunoon@123');
  await sql`
    INSERT INTO admin_users (email, password_hash, is_allowed)
    VALUES (${email}, ${h}, true)
    ON CONFLICT (email) DO UPDATE
      SET password_hash = EXCLUDED.password_hash,
          is_allowed = true,
          updated_at = NOW()
  `;
}
console.log('Seeded', emails.length, 'admin users in Neon DB.');
