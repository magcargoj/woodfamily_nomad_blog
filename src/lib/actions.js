'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

export async function savePost(formData) {
  try {
    const supabase = await createClient();

    // Map frontend camelCase to database snake_case
    const postData = {
      title: formData.title,
      slug: formData.slug,
      author: formData.author,
      country: formData.country,
      topic: formData.topic,
      date: formData.date,
      excerpt: formData.excerpt,
      read_time: formData.readTime || '5 min',
      thumbnail: formData.thumbnail || '📖',
      content: formData.content || ''
    };

    const { error } = await supabase
      .from('posts')
      .insert([postData]);

    if (error) throw error;

    revalidatePath('/');
    revalidatePath('/blog');

    return { success: true, message: 'Post successfully saved to Supabase.' };
  } catch (error) {
    console.error('Error saving post:', error);
    return { success: false, message: `Failed to save post: ${error.message}` };
  }
}
