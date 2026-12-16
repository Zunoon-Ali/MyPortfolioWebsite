import Link from 'next/link';
import { desc, eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { blogPosts } from '@/lib/schema';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Writing — Zunoon Ali', description: 'Notes on software, product engineering, and building for real business needs.' };

export default async function BlogsPage() {
  let posts: (typeof blogPosts.$inferSelect)[] = [];
  try { posts = await db.select().from(blogPosts).where(eq(blogPosts.status, 'published')).orderBy(desc(blogPosts.publishedAt)); } catch { /* Keep the editorial route available during a temporary database outage. */ }
  return <main className="editorial-page"><Link className="back-link" href="/">← Portfolio</Link><p className="label">Notes & perspectives</p><h1>Writing <span>from the work.</span></h1><p className="editorial-lede">Articles on product engineering, practical software, and the work behind it.</p>
    <div className="blog-list">{posts.length ? posts.map((post) => <article className="blog-entry" key={post.slug}><p className="label">{post.publishedAt?.toLocaleDateString('en', { dateStyle: 'medium' })}</p><h2>{post.title}</h2><p>{post.excerpt}</p><Link href={`/blogs/${post.slug}`}>Read article ↗</Link></article>) : <div className="empty-editorial">No articles published yet.</div>}</div>
  </main>;
}
