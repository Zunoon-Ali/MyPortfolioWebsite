import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/db';
import { blogPosts } from '@/lib/schema';

export const dynamic = 'force-dynamic';
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let post: typeof blogPosts.$inferSelect | undefined;
  try { [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1); } catch { notFound(); }
  if (!post || post.status !== 'published') notFound();
  return <article className="editorial-page blog-article"><Link className="back-link" href="/blogs">← All writing</Link><p className="label">{post.publishedAt?.toLocaleDateString('en', { dateStyle: 'long' })}</p><h1>{post.title}</h1><p className="editorial-lede">{post.excerpt}</p><div className="blog-body">{post.body.split(/\n\n+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></article>;
}
