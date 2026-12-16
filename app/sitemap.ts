import type { MetadataRoute } from 'next';
import { desc, eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { blogPosts } from '@/lib/schema';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-zunoon.vercel.app';
  const urls: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/blogs`, changeFrequency: 'weekly', priority: 0.6 },
  ];
  try {
    const posts = await db.select({ slug: blogPosts.slug, updatedAt: blogPosts.updatedAt, publishedAt: blogPosts.publishedAt })
      .from(blogPosts)
      .where(eq(blogPosts.status, 'published'))
      .orderBy(desc(blogPosts.publishedAt));
    urls.push(...posts.map((post) => ({
      url: `${siteUrl}/blogs/${encodeURIComponent(post.slug)}`,
      lastModified: post.updatedAt || post.publishedAt || undefined,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })));
  } catch {
    // Keep the sitemap route available when the editorial database is offline.
  }
  return urls;
}
