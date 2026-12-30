import { notFound } from 'next/navigation';

import { BlogArticleView } from '@/features/content/BlogViews';
import { contentService } from '@/lib/services/content';

export async function generateStaticParams() {
  const posts = await contentService.listBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await contentService.getBlogPost(slug);
  return { title: post ? post.title : 'Article' };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = await contentService.getBlogPost(slug);
  if (!post) notFound();
  return <BlogArticleView post={post} />;
}
