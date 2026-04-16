import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const AnimatedCounter = ({ end, duration, decimals = 0, isPercent = false }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const animate = (time) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(easeProgress * end);
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  const displayValue = count.toFixed(decimals);
  return (
    <span className="monospace stagger-child" style={{ fontSize: '32px', color: 'var(--text-primary)', fontWeight: 700 }}>
      {displayValue}{isPercent ? '%' : ''}
    </span>
  );
};

const HeroSection = ({ onTryDemo }) => {
  return (
    <div style={{
      position: 'relative',
      minHeight: 'calc(100vh - 64px)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: '0 24px',
      overflow: 'hidden'
    }}>
      {/* Fix 6: Hero Orbs */}
      <div style={{
        position: 'absolute', top: '-100px', left: '-150px',
        width: '600px', height: '600px', backgroundColor: 'var(--accent-cyan)',
        opacity: 0.06, borderRadius: '50%', filter: 'blur(80px)', zIndex: 0,
        pointerEvents: 'none', animation: 'float1 20s ease-in-out infinite alternate'
      }}></div>
      <div style={{
        position: 'absolute', bottom: '-80px', right: '-100px',
        width: '400px', height: '400px', backgroundColor: 'var(--accent-purple)',
        opacity: 0.07, borderRadius: '50%', filter: 'blur(80px)', zIndex: 0,
        pointerEvents: 'none', animation: 'float2 25s ease-in-out infinite alternate'
      }}></div>
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '300px', height: '300px', backgroundColor: 'var(--accent-cyan)',
        opacity: 0.04, borderRadius: '50%', filter: 'blur(80px)', zIndex: 0,
        pointerEvents: 'none', animation: 'float3 18s ease-in-out infinite alternate'
      }}></div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <h1 style={{
          fontSize: '72px',
          fontWeight: 700,
          margin: '0 0 16px 0',
          textShadow: '0 0 40px rgba(69, 229, 206, 0.2)'
        }}>XFakeNet</h1>
        
        <h2 style={{ fontSize: '24px', color: 'var(--text-muted)', fontWeight: 400, margin: '0 0 16px 0' }}>
          Multimodal Fake News Detection
        </h2>
        
        <p style={{ color: 'var(--text-dim)', fontSize: '18px', maxWidth: '600px', margin: '0 auto 64px auto' }}>
          DistilBERT × ResNet-50 × Cross-Modal Attention
        </p>

        <div style={{
          display: 'flex',
          gap: '40px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: '64px'
        }}>
          {[
            { label: 'F1 Score', val: 0.8909, dec: 4 },
            { label: 'AUC-ROC', val: 0.9387, dec: 4 },
            { label: 'Test Samples', val: 1500, dec: 0 },
            { label: 'Params (M)', val: 93.8, dec: 1 }
          ].map((stat, i) => (
            <div key={i} className="glass-card glass-glow-hover" style={{
              minWidth: '160px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              <AnimatedCounter end={stat.val} duration={1500} decimals={stat.dec} />
              <span style={{ color: 'var(--text-muted)', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <button className="btn btn-primary" onClick={onTryDemo} style={{ fontSize: '1.125rem', padding: '16px 32px' }}>
          Try the Demo <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
