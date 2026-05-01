'use client';

import { useEffect } from 'react';
import { pushToDataLayer } from '@/lib/gtm';
import { getFamilyRegistry } from '@/lib/family';
import { POSTS } from '@/lib/blog';
import { BlogCard } from '@/components/BlogCard';

export default function Home() {
  const family = getFamilyRegistry();

  useEffect(() => {
    pushToDataLayer('page_view', { page_type: 'homepage_global_storyteller_v1' });
  }, []);

  return (
    <main>
      
      {/* High-End Editorial Hero */}
      <section className="container" style={{ marginTop: '1rem', marginBottom: '4rem' }}>
        <div style={{ display: 'flex', gap: '4rem', alignItems: 'center', position: 'relative' }}>
          
          {/* Hero Image Tier */}
          <div className="tiered-card" style={{ flex: 1, padding: '1.5rem' }}>
            <div className="tape" style={{ left: '10%', top: '-5px', width: '150px' }}></div>
            <div style={{ width: '100%', height: '500px', overflow: 'hidden' }}>
              <img 
                src="https://picsum.photos/seed/nomad_hero/1200/800" 
                alt="Wood Family Journey" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
          </div>

          {/* Hero Text */}
          <div style={{ flex: 0.8 }}>
            <span className="uppercase-label" style={{ fontSize: '1rem', color: 'var(--color-terracotta)' }}>Welcome to the Journey</span>
            <h2 style={{ fontSize: '4.5rem', lineHeight: 1, marginBottom: '2rem' }}>
              Weaving Tales From <br /> <span style={{ color: 'var(--color-terracotta)' }}>Every Corner</span>
            </h2>
            <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '3rem', maxWidth: '500px' }}>
              Welcome to 'The Global Storyteller'—your passport to meaningful travel stories, road-schooling logs, and the logistics of a family on the move.
            </p>
            <button className="btn-terracotta">Explore the Stories</button>
          </div>

          {/* Subtle Map Compass Accent */}
          <div style={{ position: 'absolute', right: '-100px', top: '0', opacity: 0.05, pointerEvents: 'none' }}>
            <img src="https://picsum.photos/seed/compass/400/400" alt="Compass" style={{ width: '400px', filter: 'grayscale(1)' }} />
          </div>
        </div>
      </section>

      {/* Latest Adventures Section */}
      <section className="container" style={{ marginBottom: '6rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="uppercase-label">The Journal</span>
          <h2 style={{ fontSize: '3rem' }}>Latest Adventures</h2>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem' }}>
          {POSTS.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* Meet the Family Section */}
      <section style={{ backgroundColor: 'rgba(212, 163, 115, 0.05)', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="uppercase-label">The Squad</span>
            <h2 style={{ fontSize: '3rem' }}>Meet the Family</h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center' }}>
            {['jeremy', 'ashley', 'brooklynne', 'rowan'].map((member) => (
              <div key={member}>
                <div className="profile-circle">
                  <img src={`https://picsum.photos/seed/${member}/200/200`} alt={family[member].name} />
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{family[member].name}</h3>
                <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-terracotta)', fontWeight: 700 }}>{family[member].role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Map Branding */}
      <footer style={{ padding: '5rem 0 4rem', textAlign: 'center' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', opacity: 0.8 }}>
             <img src="https://picsum.photos/seed/worldmap/1200/600" alt="World Map" style={{ width: '100%', filter: 'sepia(0.5) opacity(0.5)' }} />
          </div>
          <p style={{ marginTop: '4rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.2em', opacity: 0.5 }}>
            © 2026 Wood Family Nomad | The Global Storyteller
          </p>
        </div>
      </footer>

    </main>
  );
}
