'use client';

import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="container">
      <div className="navbar">
        <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '30px', height: '30px', border: '1px solid var(--color-ink)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>🌍</div>
            <h1 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Wood Family <span style={{ fontWeight: 400 }}>Nomad</span></h1>
          </div>
        </Link>
        
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/blog">Our Journey</Link>
          <Link href="/countries">Destinations</Link>
          <Link href="/blog">Stories</Link>
          <Link href="/topics" style={{ background: 'rgba(212, 163, 115, 0.1)', padding: '5px 15px', borderRadius: '2px' }}>About Us</Link>
        </div>
      </div>
    </nav>
  );
}
