import { eq } from 'drizzle-orm';
import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/db';
import { blogPosts } from '@/lib/schema';

export const dynamic = 'force-dynamic';
const getPublishedPost = cache(async (slug: string) => {
  try {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
    return post?.status === 'published' ? post : undefined;
  } catch {
    return undefined;
  }
});

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: 'Article not found', robots: { index: false, follow: false } };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${encodeURIComponent(post.slug)}` },
    openGraph: { type: 'article', title: post.title, description: post.excerpt, publishedTime: post.publishedAt?.toISOString() },
    twitter: { card: 'summary', title: post.title, description: post.excerpt },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();
  return <article className="editorial-page blog-article"><Link className="back-link" href="/blogs">← All writing</Link><p className="label">{post.publishedAt?.toLocaleDateString('en', { dateStyle: 'long' })}</p><h1>{post.title}</h1><p className="editorial-lede">{post.excerpt}</p><div className="blog-body">{post.body.split(/\n\n+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></article>;
}
