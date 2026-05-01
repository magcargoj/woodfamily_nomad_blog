'use client';

import { COUNTRIES } from '@/lib/blog';
import { trackDestinationClick } from '@/lib/gtm';

export default function DestinationsPage() {
  return (
    <main className="container">
      <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
        <span className="uppercase-label">The Expedition</span>
        <h2 style={{ fontSize: '4rem' }}>Global Bases</h2>
        <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '1rem auto' }}>
          Mapping our journey across the world. From active bases to future jumps.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4rem' }}>
        {Object.values(COUNTRIES).map((country) => (
          <div key={country.id} className="tiered-card" style={{ padding: '2rem' }}>
            <div className="stamp" style={{ top: '-15px', right: '-15px' }}>
              <div className="stamp-round" style={{ borderColor: 'var(--color-indigo)', color: 'var(--color-indigo)' }}>
                {country.status}
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{country.name} {country.flag}</h3>
                <p style={{ fontSize: '0.8rem', color: '#999', fontFamily: 'monospace' }}>
                  LAT: {country.coords[0]} | LNG: {country.coords[1]}
                </p>
              </div>
            </div>

            <p style={{ marginTop: '2rem', color: '#555' }}>
              Detailed logs and expedition reports from our base in {country.name}.
            </p>

            <button 
              className="btn-terracotta" 
              style={{ marginTop: '2rem', width: '100%' }}
              onClick={() => trackDestinationClick(country.id)}
            >
              View Base Logs
            </button>
          </div>
        ))}

        {/* The Next Jump Placeholder */}
        <div className="tiered-card" style={{ padding: '2rem', borderStyle: 'dashed', opacity: 0.6 }}>
          <h3 style={{ fontSize: '2.5rem', color: '#999' }}>Next Jump? ❓</h3>
          <p style={{ marginTop: '1rem' }}>Suggest our next global coordinate.</p>
        </div>
      </div>

      {/* Mini Map Visual Placeholder */}
      <div style={{ marginTop: '8rem', padding: '4rem', background: 'rgba(0,0,0,0.02)', borderRadius: '4px', textAlign: 'center' }}>
        <img 
          src="https://picsum.photos/seed/expedition_map/1200/400" 
          alt="Expedition Map" 
          style={{ width: '100%', filter: 'sepia(0.3) contrast(1.1)' }} 
        />
        <p className="uppercase-label" style={{ marginTop: '2rem' }}>Expedition Visualizer v1.0</p>
      </div>
    </main>
  );
}
