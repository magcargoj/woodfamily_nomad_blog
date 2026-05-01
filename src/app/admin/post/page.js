'use client';

import { useState } from 'react';
import { AUTHORS, COUNTRIES, TOPICS } from '@/lib/blog';

import { savePost } from '@/lib/actions';

export default function AdminPostPortal() {
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    author: 'ashley',
    country: 'guatemala',
    topic: 'logistics',
    date: new Date().toISOString().split('T')[0],
    status: 'draft',
    excerpt: '',
    readTime: '5 min',
    thumbnail: '📖',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    const result = await savePost(formData);
    setIsSaving(false);
    if (result.success) {
      setSubmitted(true);
    } else {
      alert('Failed to save post.');
    }
  };

  return (
    <main className="container">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '3rem', fontFamily: 'var(--font-serif)' }}>Mission Log: Editor</h2>
        <span className="handwritten">Drafting the next global story...</span>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="tiered-card" style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem' }}>
          <div className="tape" style={{ left: '50%', top: '-15px' }}></div>
          
          {/* Status & Date Bar */}
          <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', background: 'rgba(212, 163, 115, 0.05)', padding: '1rem', borderRadius: '2px' }}>
            <div style={{ flex: 1 }}>
              <label className="uppercase-label">Log Status</label>
              <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd' }}>
                <option value="draft">📁 Draft (Internal Only)</option>
                <option value="published">🌐 Published (Live on Site)</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label className="uppercase-label">Mission Date</label>
              <input 
                type="date" 
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd' }} 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label className="uppercase-label">Mission Title</label>
              <input 
                type="text" 
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value, slug: e.target.value.toLowerCase().replace(/ /g, '-')})}
                style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd' }} 
                placeholder="Ex: Exploring the Ancient Tikal Ruins..."
                required
              />
            </div>
            <div>
              <label className="uppercase-label">URL Slug</label>
              <input type="text" value={formData.slug} disabled style={{ width: '100%', padding: '0.8rem', background: '#f9f9f9', border: '1px solid #ddd' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <label className="uppercase-label">Author</label>
              <select value={formData.author} onChange={(e) => setFormData({...formData, author: e.target.value})} style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd' }}>
                {Object.values(AUTHORS).map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </div>
            <div>
              <label className="uppercase-label">Base/Destination</label>
              <select value={formData.country} onChange={(e) => setFormData({...formData, country: e.target.value})} style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd' }}>
                {Object.values(COUNTRIES).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="uppercase-label">Topic</label>
              <select value={formData.topic} onChange={(e) => setFormData({...formData, topic: e.target.value})} style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd' }}>
                {Object.values(TOPICS).map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
          </div>

          {/* Media Upload Zone */}
          <div style={{ marginBottom: '2rem', padding: '2rem', border: '2px dashed #ddd', textAlign: 'center', background: '#fafafa' }}>
            <label className="uppercase-label">Mission Media (Photos/Videos)</label>
            <div style={{ marginTop: '1rem' }}>
              <input type="file" multiple style={{ display: 'none' }} id="file-upload" />
              <label htmlFor="file-upload" style={{ cursor: 'pointer', color: 'var(--color-terracotta)', fontWeight: 700 }}>
                📁 CLICK TO UPLOAD OR DRAG & DROP
              </label>
              <p style={{ fontSize: '0.7rem', color: '#999', marginTop: '0.5rem' }}>System will automatically optimize for web-safe viewing.</p>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label className="uppercase-label">Log Excerpt</label>
            <textarea 
              value={formData.excerpt}
              onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
              style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', minHeight: '100px' }} 
              placeholder="How would you summarize this adventure in one paragraph?"
              required
            ></textarea>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button type="button" className="btn-terracotta" style={{ background: '#eee', color: '#666' }} disabled={isSaving}>Save Progress</button>
            <button type="submit" className="btn-terracotta" disabled={isSaving}>{isSaving ? 'Publishing...' : 'Publish Mission Log'}</button>
          </div>
        </form>
      ) : (
        <div className="tiered-card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '4rem' }}>
          <h3 style={{ fontSize: '2rem', color: 'var(--color-terracotta)' }}>Mission Successfully Logged!</h3>
          <p className="handwritten" style={{ margin: '2rem 0' }}>The coordinates for "{formData.title}" have been saved.</p>
          <div style={{ textAlign: 'left', background: '#f0f0f0', padding: '1rem', fontSize: '0.8rem', borderLeft: '4px solid var(--color-indigo)' }}>
             <p><strong>DATE:</strong> {formData.date}</p>
             <p><strong>STATUS:</strong> {formData.status.toUpperCase()}</p>
             <p><strong>FORENSICS:</strong> GTM Metadata & SEO Schema Generated.</p>
          </div>
          <button onClick={() => setSubmitted(false)} className="btn-terracotta" style={{ marginTop: '2rem' }}>Create New Log</button>
        </div>
      )}
    </main>
  );
}
