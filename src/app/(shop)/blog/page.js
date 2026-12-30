import { BlogListingView } from '@/features/content/BlogViews';
import { contentService } from '@/lib/services/content';

export const metadata = { title: 'Blogs & technical news' };

export default async function BlogPage() {
  const posts = await contentService.listBlogPosts();
  return <BlogListingView posts={posts} />;
}
