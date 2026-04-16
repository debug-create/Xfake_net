import React, { useState, useEffect } from 'react';
import sampleData from '../data/sample_data.json';

const DatasetExplorer = () => {
  const [filter, setFilter] = useState('All');
  const [limit, setLimit] = useState(20);
  const [search, setSearch] = useState('');

  const filtered = sampleData.filter(d => {
    if (filter !== 'All' && d.label !== filter) return false;
    if (search && !d.clean_title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }).slice(0, limit);

  const realCount = sampleData.filter(d => d.label === 'REAL').length;
  const fakeCount = sampleData.filter(d => d.label === 'FAKE').length;
  const realPct = Math.round(realCount / sampleData.length * 100);
  const fakePct = Math.round(fakeCount / sampleData.length * 100);

  return (
    <div>
      <h2 style={{ fontSize: '32px', marginBottom: '8px' }}>Fakeddit Dataset — Validation Split</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
        1,500 samples · 1:1 Real:Fake · stratified
      </p>

      {/* Mini Stats */}
      <div style={{ display: 'flex', gap: '24px', marginBottom: '24px', fontSize: '14px' }}>
        <div>
          Real: <span style={{ color: 'var(--accent-green)' }}>{realPct}%</span> ({realCount})
        </div>
        <div>
          Fake: <span style={{ color: 'var(--accent-red)' }}>{fakePct}%</span> ({fakeCount})
        </div>
        <div style={{ marginLeft: 'auto', color: 'var(--text-dim)' }}>
          Showing {filtered.length} rows
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '8px', background: 'var(--bg-glass-1)', padding: '4px', borderRadius: '8px' }}>
          {['All', 'REAL', 'FAKE'].map(f => (
            <button key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? 'var(--bg-panel)' : 'transparent',
                border: filter === f ? '1px solid var(--border-glass)' : '1px solid transparent',
                color: filter === f ? 'var(--text-primary)' : 'var(--text-muted)',
                padding: '6px 16px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <input 
          type="text" 
          placeholder="Search headings..." 
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: '300px' }}
        />
        <select value={limit} onChange={e => setLimit(Number(e.target.value))} style={{ width: 'auto', background: 'var(--bg-glass-1)', cursor: 'pointer' }}>
          <option value={10}>Show 10</option>
          <option value={20}>Show 20</option>
          <option value={40}>Show 40</option>
        </select>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
        {filtered.map((item, index) => (
          <PostCard key={item.id} data={item} index={index} />
        ))}
      </div>
    </div>
  );
};

const PostCard = ({ data, index }) => {
  const isReal = data.label === 'REAL';
  const accent = isReal ? 'var(--accent-green)' : 'var(--accent-red)';
  const [clicked, setClicked] = useState(false);
  const [active, setActive] = useState(false);

  const handleCopy = () => {
    setClicked(true);
    setActive(true);
    setTimeout(() => setClicked(false), 150);
    setTimeout(() => setActive(false), 2000); // active ring lasts a bit
    if (window.__loadDemoData) {
      window.__loadDemoData(data);
    }
  };

  return (
    <div 
      className="glass-card" 
      onClick={handleCopy} 
      style={{
        cursor: 'pointer',
        padding: '0',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transform: clicked ? 'scale(0.97)' : 'scale(1)',
        transition: 'transform 0.1s, box-shadow 0.2s, outline 0.2s',
        outline: active ? `2px solid var(--accent-cyan)` : '2px solid transparent',
        outlineOffset: '2px',
        animationDelay: `${index * 50}ms` // stagger if entering
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = `0 8px 32px var(--shadow-glass), 0 8px 24px ${isReal ? 'rgba(50,213,131,0.2)' : 'rgba(255,75,110,0.2)'}, inset 0 1px 0 var(--inset-glass)`;
      }}
      onMouseLeave={e => {
        if (!clicked) e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = `0 8px 32px var(--shadow-glass), inset 0 1px 0 var(--inset-glass)`;
      }}
    >
      <div style={{ height: '4px', width: '100%', background: accent }}></div>
      
      {data.hasImage && data.image_url && (
        <div style={{ height: '160px', width: '100%', overflow: 'hidden', background: 'var(--bg-base)' }}>
          <img 
            src={data.image_url} 
            alt="Thumbnail" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => e.target.style.display = 'none'}
          />
        </div>
      )}
      
      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h4 style={{ 
          margin: '0 0 12px 0', 
          fontSize: '16px', 
          lineHeight: '1.4',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {data.clean_title}
        </h4>
        
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
          <span style={{ 
            display: 'flex', alignItems: 'center', gap: '6px',
            background: 'var(--bg-glass-1)', padding: '4px 8px', borderRadius: '12px',
            boxShadow: `0 0 8px ${isReal ? 'rgba(50,213,131,0.4)' : 'rgba(255,75,110,0.4)'}`,
            color: 'var(--text-primary)', fontWeight: 600
          }}>
            <span style={{ 
              display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: accent 
            }}></span>
            {data.label}
          </span>
          <span>{data.author || 'unknown'}</span>
          <span style={{ color: 'var(--text-dim)' }}>{data.domain}</span>
        </div>
      </div>
    </div>
  );
}

export default DatasetExplorer;
