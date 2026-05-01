'use server';

import fs from 'fs';
import path from 'path';

export async function savePost(formData) {
  try {
    // Define the path to the posts.json file
    const dataFilePath = path.join(process.cwd(), 'src', 'data', 'posts.json');
    
    // Read existing posts
    let posts = [];
    if (fs.existsSync(dataFilePath)) {
      const fileData = fs.readFileSync(dataFilePath, 'utf8');
      posts = JSON.parse(fileData);
    }

    // Add the new post to the array
    posts.unshift(formData); // Add to the beginning

    // Write back to the file
    fs.writeFileSync(dataFilePath, JSON.stringify(posts, null, 2), 'utf8');

    return { success: true, message: 'Post successfully saved.' };
  } catch (error) {
    console.error('Error saving post:', error);
    return { success: false, message: 'Failed to save post.' };
  }
}
