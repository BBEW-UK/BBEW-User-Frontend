import { BLOG_POSTS, BRANDS, COLLECTIONS, FAQS, HELP_ARTICLES, HELP_CATEGORIES, POLICY_DOCS } from '@/lib/mock/storefront';

import { clone, defineService } from './service';

/**
 * Content, brands, collections, help centre, blog and policies.
 * Mock mode serves deterministic sample content until CMS APIs ship (backend request #3).
 */
export const contentService = defineService({
  module: 'content & cms',
  phase: 'request #3',
  mock: {
    async listBrands() {
      return clone(BRANDS);
    },
    async getBrand(slug) {
      return clone(BRANDS.find((b) => b.slug === slug) ?? null);
    },
    async getCollection(slug) {
      return clone(COLLECTIONS[slug] ?? null);
    },
    async listCollections() {
      return clone(Object.values(COLLECTIONS));
    },
    async listHelpCategories() {
      return clone(HELP_CATEGORIES);
    },
    async listHelpArticles() {
      return clone(HELP_ARTICLES);
    },
    async getHelpArticle(slug) {
      return clone(HELP_ARTICLES.find((a) => a.slug === slug) ?? null);
    },
    async listFaqs() {
      return clone(FAQS);
    },
    async listBlogPosts() {
      return clone(BLOG_POSTS);
    },
    async getBlogPost(slug) {
      return clone(BLOG_POSTS.find((p) => p.slug === slug) ?? null);
    },
    async getPolicy(slug) {
      return clone(POLICY_DOCS[slug] ?? null);
    },
    async submitContactEnquiry(payload) {
      return {
        reference: 'ENQ-2026-4418',
        receivedAt: '2026-12-21T10:00:00Z',
        name: `${payload.firstName || ''} ${payload.lastName || ''}`.trim() || 'Customer',
      };
    },
  },
});
