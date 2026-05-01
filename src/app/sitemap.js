import { COUNTRIES, TOPICS, getPosts } from '@/lib/blog';

export default async function sitemap() {
  const baseUrl = 'https://woodfamilync.com';
  const posts = await getPosts();

  // Base Pages
  const routes = ['', '/blog', '/countries', '/topics', '/about'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }));

  // Blog Posts
  const blogPosts = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.date,
  }));

  // Country Collections
  const countryPages = Object.keys(COUNTRIES).map((country) => ({
    url: `${baseUrl}/countries/${country}`,
    lastModified: new Date().toISOString().split('T')[0],
  }));

  // Topic Collections
  const topicPages = Object.keys(TOPICS).map((topic) => ({
    url: `${baseUrl}/topics/${topic}`,
    lastModified: new Date().toISOString().split('T')[0],
  }));

  return [...routes, ...blogPosts, ...countryPages, ...topicPages];
}
