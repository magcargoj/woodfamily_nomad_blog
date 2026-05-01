import POSTS_DATA from '@/data/posts.json';

export const AUTHORS = {
  jeremy: { id: 'jeremy', name: 'Jeremy', role: 'Architect', color: '#D4A373', bio: 'The technical lead and logistics mastermind.' },
  ashley: { id: 'ashley', name: 'Ashley', role: 'Planner', color: '#4A5759', bio: 'Content curator and snack laboratory lead.' },
  brooklynne: { id: 'brooklynne', name: 'Brooklynne', role: 'Road Scholar', color: '#E9C46A', bio: '5th grade nomad and lead explorer.' },
  rowan: { id: 'rowan', name: 'Rowan', role: 'Road Scholar', color: '#8BC34A', bio: '3rd grade nomad and professional rock climber.' },
};

export const COUNTRIES = {
  guatemala: { id: 'guatemala', name: 'Guatemala', flag: '🇬🇹', coords: [14.5667, -90.7333], status: 'Active Base' },
  mexico: { id: 'mexico', name: 'Mexico', flag: '🇲🇽', coords: [17.0658, -96.7244], status: 'Future Base' },
  hungary: { id: 'hungary', name: 'Hungary', flag: '🇭🇺', coords: [47.4979, 19.0402], status: 'Ancestral HQ' },
};

export const TOPICS = {
  logistics: { id: 'logistics', name: 'Logistics', icon: '🗺️', description: 'The how-to of base jumping.' },
  reviews: { id: 'reviews', name: 'Reviews', icon: '🎒', description: 'Tested gear for the road.' },
  education: { id: 'education', name: 'Education', icon: '🏫', description: 'Road schooling adventures.' },
  snacks: { id: 'snacks', name: 'Snacks', icon: '🥨', description: 'The global snack lab.' },
};

export const POSTS = POSTS_DATA;

// Content Discovery Utilities
export const getPostsByAuthor = (authorId) => POSTS.filter(p => p.author === authorId);
export const getPostsByCountry = (countryId) => POSTS.filter(p => p.country === countryId);
export const getPostsByTopic = (topicId) => POSTS.filter(p => p.topic === topicId);

// SEO / JSON-LD Utility
export function getPostSchema(post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "datePublished": post.date,
    "author": {
      "@type": "Person",
      "name": AUTHORS[post.author].name
    },
    "description": post.excerpt
  };
}
