import { BLOG_CATEGORIES, getCategoryMeta } from './blogs/categories.js';
import { cctvBlogs } from './blogs/cctvBlogs.js';
import { doorPhoneBlogs } from './blogs/doorPhoneBlogs.js';
import { smartHomeBlogs } from './blogs/smartHomeBlogs.js';
import { biometricBlogs } from './blogs/biometricBlogs.js';
import { featuredGuides } from './blogs/featuredGuides.js';

export { BLOG_CATEGORIES, getCategoryMeta };

export const blogsData = [
  ...cctvBlogs,
  ...doorPhoneBlogs,
  ...smartHomeBlogs,
  ...biometricBlogs,
  ...featuredGuides,
];

export const getBlogPath = (blog) => {
  if (!blog) return '/blog/';
  if (blog.path) return blog.path.endsWith('/') ? blog.path : `${blog.path}/`;
  return `/blog/${blog.slug}/`;
};

export const getBlogsByCategory = (categoryKey) => {
  if (!categoryKey || categoryKey === 'all') return blogsData;
  return blogsData.filter((b) => b.categoryKey === categoryKey || b.category === categoryKey);
};

export const getFeaturedBlogs = (limit = 4) => {
  const flagged = blogsData.filter((b) => b.featured);
  return (flagged.length ? flagged : blogsData).slice(0, limit);
};

export const getPopularBlogs = (limit = 5, excludeId = null) => {
  const pool = blogsData.filter((b) => b.popular && b.id !== excludeId);
  const rest = blogsData.filter((b) => !b.popular && b.id !== excludeId);
  return [...pool, ...rest].slice(0, limit);
};

export const getLatestBlogs = (limit = 6, excludeId = null) =>
  [...blogsData]
    .filter((b) => b.id !== excludeId)
    .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''))
    .slice(0, limit);

export const getRelatedBlogs = (blog, limit = 4) => {
  if (!blog) return [];
  const curated = (blog.relatedBlogIds || [])
    .map((id) => blogsData.find((b) => b.id === id))
    .filter((b) => b && b.id !== blog.id);

  const sameCat = blogsData.filter(
    (b) =>
      b.id !== blog.id &&
      b.categoryKey === blog.categoryKey &&
      !curated.some((c) => c.id === b.id)
  );

  const others = blogsData.filter(
    (b) =>
      b.id !== blog.id &&
      !curated.some((c) => c.id === b.id) &&
      !sameCat.some((s) => s.id === b.id)
  );

  return [...curated, ...sameCat, ...others].slice(0, limit);
};
