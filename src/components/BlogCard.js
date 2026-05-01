import Link from 'next/link';
import { AUTHORS, COUNTRIES } from '@/lib/blog';

export function BlogCard({ post }) {
  const country = COUNTRIES[post.country];

  return (
    <div className="tiered-card" style={{ maxWidth: '350px' }}>
      <div className="tape"></div>
      {/* Travel Stamp Overlay */}
      <div className="stamp" style={{ top: '-10px', right: '-10px' }}>
        <div className="stamp-round">
          PASSPORT<br/>{country.id.toUpperCase()}
        </div>
      </div>

      <div style={{ width: '100%', aspectRatio: '1.2', overflow: 'hidden', marginBottom: '1.5rem' }}>
        <img 
          src={`https://picsum.photos/seed/${post.slug}/600/500`} 
          alt={post.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <div style={{ padding: '0 0.5rem 1rem' }}>
        <span className="uppercase-label">{country.name}</span>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem', lineHeight: 1.2 }}>{post.title}</h3>
        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1.5rem' }}>{post.excerpt}</p>
        
        <Link href={`/blog/${post.slug}`} style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-terracotta)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Read more →
        </Link>
      </div>
    </div>
  );
}
