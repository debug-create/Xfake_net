import React, { useEffect, useRef, useState } from 'react';

const AblationChart = () => {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const data = [
    { label: 'Image Only', val: 68.36, color: 'var(--text-dim)', delta: null },
    { label: 'Text Only', val: 85.03, color: 'var(--text-dim)', delta: '+16.67pp' },
    { label: 'Early Fusion Concat', val: 86.76, color: 'var(--text-dim)', delta: '+1.73pp' },
    { label: 'XFakeNet (Ours) ★', val: 89.09, color: 'var(--accent-cyan)', delta: '+2.33pp', isOurs: true }
  ];

  return (
    <div ref={containerRef}>
      <h2 style={{ fontSize: '32px', marginBottom: '40px', textAlign: 'center' }}>What Does Each Component Add?</h2>
      
      <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', background: 'var(--bg-panel)' }}>
        {data.map((item, i) => (
          <React.Fragment key={i}>
            {item.delta && (
              <div style={{
                display: 'flex',
                justifyContent: 'flex-end',
                paddingRight: '20%',
                margin: '8px 0'
              }}>
                <span style={{
                  background: item.isOurs ? 'rgba(69, 229, 206, 0.2)' : 'var(--bg-glass)',
                  color: item.isOurs ? 'var(--accent-cyan)' : 'var(--text-muted)',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: item.isOurs ? 'bold' : 'normal',
                  boxShadow: item.isOurs ? '0 0 10px rgba(69,229,206,0.3)' : 'none'
                }}>
                  {item.delta}
                </span>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', height: '40px' }}>
              <div style={{ width: '160px', textAlign: 'right', fontWeight: item.isOurs ? 700 : 400, color: item.isOurs ? 'var(--accent-cyan)' : 'var(--text-primary)' }}>
                {item.label}
              </div>
              <div style={{ flex: 1, position: 'relative', height: '24px', background: 'var(--bg-base)', borderRadius: '4px', overflow: 'hidden' }}>
                <div className={item.isOurs ? 'xfakenet-bar' : ''} style={{
                  height: '100%',
                  width: inView ? `${item.val}%` : '0%',
                  background: item.color,
                  transition: `width 0.9s cubic-bezier(0.4,0,0.2,1) ${i * 130}ms`,
                  boxShadow: item.isOurs ? '0 0 14px rgba(69,229,206,0.35)' : 'none'
                }}></div>
              </div>
              <div className="monospace" style={{ width: '80px', color: item.isOurs ? 'var(--accent-cyan)' : 'var(--text-primary)' }}>
                {item.val.toFixed(1)}%
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', marginTop: '40px', flexWrap: 'wrap' }}>
        <div className="glass-card" style={{ textAlign: 'center', minWidth: '250px' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Text-only AUC</div>
          <div className="monospace" style={{ fontSize: '32px' }}>0.9102</div>
        </div>
        <div className="glass-card" style={{ textAlign: 'center', border: '1px solid var(--accent-cyan)', minWidth: '250px' }}>
          <div style={{ color: 'var(--accent-cyan)', marginBottom: '8px' }}>XFakeNet AUC</div>
          <div className="monospace" style={{ fontSize: '32px' }}>0.9387 <span style={{fontSize: '16px'}}> (+2.85pp)</span></div>
        </div>
      </div>
    </div>
  );
};

export default AblationChart;
