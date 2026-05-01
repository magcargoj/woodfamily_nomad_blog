import { getPosts } from '@/lib/blog';
import { BlogCard } from '@/components/BlogCard';

export default async function BlogListing() {
  const posts = await getPosts();

  return (
    <main className="pop-container">
      <header style={{ marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '6rem', fontFamily: 'var(--font-comic)', transform: 'rotate(-2deg)' }}>
          THE <span style={{ color: 'var(--color-pink)' }}>JOURNAL</span>
        </h1>
        <p style={{ fontSize: '1.5rem', fontWeight: 700, opacity: 0.8 }}>
          EVERY STORY, EVERY BASE, EVERY SNACK.
        </p>
      </header>

      {/* Filter Bar Placeholder */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
        <span className="pop-button" style={{ fontSize: '1rem', background: 'var(--color-cyan)' }}>ALL BASES</span>
        <span className="pop-button" style={{ fontSize: '1rem', background: 'var(--color-yellow)' }}>ALL TOPICS</span>
        <span className="pop-button" style={{ fontSize: '1rem', background: 'var(--color-pink)', color: 'white' }}>ALL SQUAD</span>
      </div>

      <div className="blog-grid">
        {posts.map(post => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </main>
  );
}
