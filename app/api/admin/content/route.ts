import { desc, notInArray } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { siteContent } from '@/lib/schema';
import { blogPosts } from '@/lib/schema';
import { isAdminSessionValid } from '@/lib/adminAuth';

export const runtime = 'nodejs';
async function authorized() {
  const expected = process.env.ADMIN_PASSWORD;
  return isAdminSessionValid((await cookies()).get('portfolio-admin')?.value, expected);
}

export async function GET() {
  if (!(await authorized())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const [rows, posts] = await Promise.all([db.select().from(siteContent), db.select().from(blogPosts).orderBy(desc(blogPosts.updatedAt))]);
  return NextResponse.json({ ...Object.fromEntries(rows.map((row) => [row.key, row.value])), blogPosts: posts });
}

export async function PUT(request: Request) {
  if (!(await authorized())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) return NextResponse.json({ error: 'Expected a JSON object.' }, { status: 400 });
  for (const [key, value] of Object.entries(body)) {
    if (key === 'blogPosts' && Array.isArray(value)) {
      const slugs = value.flatMap((item) => item && typeof item === 'object' && typeof item.slug === 'string' ? [item.slug] : []);
      for (const item of value) {
        if (!item || typeof item !== 'object' || typeof item.slug !== 'string' || typeof item.title !== 'string') continue;
        await db.insert(blogPosts).values({ slug: item.slug, title: item.title, excerpt: String(item.excerpt ?? ''), body: String(item.body ?? ''), coverImage: typeof item.coverImage === 'string' ? item.coverImage : null, status: item.status === 'published' ? 'published' : 'draft', publishedAt: item.status === 'published' ? new Date(item.publishedAt ?? Date.now()) : null, updatedAt: new Date() }).onConflictDoUpdate({ target: blogPosts.slug, set: { title: item.title, excerpt: String(item.excerpt ?? ''), body: String(item.body ?? ''), coverImage: typeof item.coverImage === 'string' ? item.coverImage : null, status: item.status === 'published' ? 'published' : 'draft', publishedAt: item.status === 'published' ? new Date(item.publishedAt ?? Date.now()) : null, updatedAt: new Date() } });
      }
      // The Journal editor treats removing a post and saving as a real delete.
      if (slugs.length) await db.delete(blogPosts).where(notInArray(blogPosts.slug, slugs));
      else await db.delete(blogPosts);
      continue;
    }
    if (!/^[a-z0-9_-]{1,80}$/i.test(key)) continue;
    await db.insert(siteContent).values({ key, value }).onConflictDoUpdate({ target: siteContent.key, set: { value, updatedAt: new Date() } });
  }
  return NextResponse.json({ ok: true });
}
