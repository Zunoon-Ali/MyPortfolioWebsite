import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PUBLIC_KEYS = ['portfolio', 'profile', 'projects', 'otherProjects', 'capabilities', 'skills', 'techStack', 'services', 'developmentApproach', 'experience', 'education', 'credentials', 'faqs', 'testimonials', 'navigation', 'sections', 'theme', 'footer'] as const;
const PRIVATE_FIELDS = new Set(['blogPosts', 'drafts', 'adminPassword', 'password', 'token', 'secret', 'apiKey']);

function sanitizePublicContent(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.filter((item) => !(item && typeof item === 'object' && !Array.isArray(item) && ('status' in item && item.status === 'draft' || 'published' in item && item.published === false))).map(sanitizePublicContent);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).filter(([key]) => !PRIVATE_FIELDS.has(key)).map(([key, entry]) => [key, sanitizePublicContent(entry)]));
  }
  return value;
}

export async function GET() {
  try {
    const [{ db }, { siteContent }, { inArray }] = await Promise.all([
      import('@/lib/db'),
      import('@/lib/schema'),
      import('drizzle-orm'),
    ]);
    const rows = await db.select({ key: siteContent.key, value: siteContent.value }).from(siteContent).where(inArray(siteContent.key, [...PUBLIC_KEYS]));
    const publicContent = Object.fromEntries(rows.map(({ key, value }) => [key, sanitizePublicContent(value)]));
    return NextResponse.json(publicContent, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } });
  } catch {
    // The statically authored portfolio remains available if the database is not configured.
    return NextResponse.json({}, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } });
  }
}
