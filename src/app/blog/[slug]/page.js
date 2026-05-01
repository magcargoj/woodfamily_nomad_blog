import { AUTHORS, COUNTRIES, getPostSchema, getPostBySlug } from '@/lib/blog';
import GtmTracker from '@/components/GtmTracker';
import Link from 'next/link';

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) return <div className="container"><h2>STORY LOG NOT FOUND!</h2></div>;

  const author = AUTHORS[post.author];
  const country = COUNTRIES[post.country];
  const schema = getPostSchema(post);

  return (
    <main className="container">
      <GtmTracker 
        event="page_view" 
        data={{ 
          page_type: 'story_log', 
          story_slug: post.slug,
          author: post.author,
          country: post.country
        }} 
      />

      {/* JSON-LD Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Link href="/blog" style={{ marginBottom: '3rem', display: 'inline-block', fontWeight: 700, color: 'var(--color-indigo)', textDecoration: 'none' }}>
        ← BACK TO JOURNAL
      </Link>
      
      <article>
        <header style={{ marginBottom: '5rem' }}>
          <span className="uppercase-label">{country.name} {country.flag} | {post.read_time} READ</span>
          <h1 style={{ fontSize: '5rem', lineHeight: 1.1, textAlign: 'left', margin: '1rem 0 3rem' }}>{post.title}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', borderTop: '1px solid #eee', paddingTop: '2rem' }}>
            <div className="profile-circle" style={{ width: '60px', height: '60px', margin: 0 }}>
              <img src={`https://picsum.photos/seed/${post.author}/200/200`} alt={author.name} />
            </div>
            <div>
              <p style={{ fontWeight: 700 }}>{author.name}</p>
              <p style={{ fontSize: '0.8rem', color: '#999' }}>{author.role} | Logged on {post.date}</p>
            </div>
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '6rem' }}>
          {/* Main Story Content */}
          <div style={{ fontSize: '1.25rem', lineHeight: 1.8, color: '#333' }}>
            <p style={{ fontSize: '1.6rem', fontWeight: 400, fontStyle: 'italic', color: 'var(--color-terracotta)', marginBottom: '3rem', borderLeft: '4px solid var(--color-terracotta)', paddingLeft: '2rem' }}>
              {post.excerpt}
            </p>
            
            <p style={{ marginBottom: '2rem' }}>
              {post.content || (
                <>
                  We arrived in {country.name} with three suitcases and six hearts full of excitement. 
                  The transition from a fixed zip code to a global coordinate has been the greatest challenge 
                  and the greatest reward of our lives.
                </>
              )}
            </p>

            <div className="tiered-card" style={{ margin: '4rem 0' }}>
              <div className="tape" style={{ left: '5%', top: '-10px' }}></div>
              <img src={`https://picsum.photos/seed/${post.slug}_alt/1200/600`} alt="Logbook Photo" style={{ width: '100%', borderRadius: '2px' }} />
              <p style={{ fontSize: '0.8rem', fontStyle: 'italic', marginTop: '1rem', color: '#666' }}>Photo Log: Captured during our first week in base.</p>
            </div>

            <p>
              This is where the depth of the story unfolds. We'll be documenting the technical challenges 
              of remote work, the joy of road-schooling, and the discovery of new global cultures.
            </p>
          </div>

          {/* Sidebar / Meta-Data */}
          <aside>
            <div className="tiered-card" style={{ padding: '2rem', background: 'rgba(212, 163, 115, 0.05)' }}>
              <h4 className="uppercase-label">Base Stats</h4>
              <p style={{ marginBottom: '1rem' }}><strong>Status:</strong> {country.status}</p>
              <p style={{ marginBottom: '1rem' }}><strong>Topic:</strong> {post.topic.toUpperCase()}</p>
              <p><strong>Coordinates:</strong> <br/> {country.coords.join(', ')}</p>
            </div>

            <div style={{ marginTop: '3rem', padding: '1rem' }}>
              <h4 className="uppercase-label">Author Bio</h4>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>{author.bio}</p>
            </div>
          </aside>
        </div>
      </article>

      {/* Narrative Footer */}
      <footer style={{ marginTop: '10rem', borderTop: '1px solid #eee', paddingTop: '4rem', paddingBottom: '6rem' }}>
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontSize: '2rem', marginBottom: '2rem' }}>More From the Expedition</h3>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
             <button className="btn-terracotta">Previous Log</button>
             <button className="btn-terracotta" style={{ background: 'var(--color-indigo)' }}>Next Log</button>
          </div>
        </div>
      </footer>
    </main>
  );
}
