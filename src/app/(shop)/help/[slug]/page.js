import { notFound } from 'next/navigation';

import { HelpArticleView } from '@/features/content/HelpViews';
import { contentService } from '@/lib/services/content';

export async function generateStaticParams() {
  const articles = await contentService.listHelpArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await contentService.getHelpArticle(slug);
  return { title: article ? article.title : 'Help article' };
}

export default async function HelpArticlePage({ params }) {
  const { slug } = await params;
  const [article, all] = await Promise.all([
    contentService.getHelpArticle(slug),
    contentService.listHelpArticles(),
  ]);
  if (!article) notFound();
  return <HelpArticleView article={article} related={all.filter((a) => a.slug !== slug)} />;
}
