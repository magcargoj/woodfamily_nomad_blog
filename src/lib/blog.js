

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

import { createClient } from '@/utils/supabase/server';

// Content Discovery Utilities
export async function getPosts() {
  try {
    const supabase = await createClient();
    const { data: posts, error } = await supabase
      .from('posts')
      .select('*')
      .order('date', { ascending: false });
    
    if (error) {
      console.error('Error fetching posts:', error);
      return [];
    }
    return posts || [];
  } catch (error) {
    console.error('getPosts failed:', error);
    return [];
  }
}

export async function getPostBySlug(slug) {
  try {
    const supabase = await createClient();
    const { data: post, error } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .single();
    
    if (error) {
      console.error('Error fetching post:', error);
      return null;
    }
    return post;
  } catch (error) {
    console.error('getPostBySlug failed:', error);
    return null;
  }
}

export async function getPostsByAuthor(authorId) {
  try {
    const supabase = await createClient();
    const { data: posts, error } = await supabase
      .from('posts')
      .select('*')
      .eq('author', authorId)
      .order('date', { ascending: false });
    
    return posts || [];
  } catch (error) {
    console.error('getPostsByAuthor failed:', error);
    return [];
  }
}

export async function getPostsByCountry(countryId) {
  try {
    const supabase = await createClient();
    const { data: posts, error } = await supabase
      .from('posts')
      .select('*')
      .eq('country', countryId)
      .order('date', { ascending: false });
    
    return posts || [];
  } catch (error) {
    console.error('getPostsByCountry failed:', error);
    return [];
  }
}

export async function getPostsByTopic(topicId) {
  try {
    const supabase = await createClient();
    const { data: posts, error } = await supabase
      .from('posts')
      .select('*')
      .eq('topic', topicId)
      .order('date', { ascending: false });
    
    return posts || [];
  } catch (error) {
    console.error('getPostsByTopic failed:', error);
    return [];
  }
}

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
