import React, { useMemo, useState, useEffect } from 'react';
import { generateTokenWeights } from '../utils/tokenWeights';

const TokenAttention = ({ text }) => {
  const tokens = useMemo(() => {
    return generateTokenWeights(text);
  }, [text]);

  const [visible, setVisible] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setVisible(v => Math.min(v + 1, tokens.length));
    }, 30);
    return () => clearInterval(t);
  }, [tokens.length]);

  return (
    <div style={{ marginBottom: '20px' }}>
      <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', color: 'var(--text-primary)' }}>Token Influence</h3>
      <p style={{ margin: '0 0 16px 0', fontSize: '12px', color: 'var(--text-muted)' }}>Attention weights from final DistilBERT layer</p>
      
      <div style={{
        padding: '16px',
        background: 'var(--bg-base)',
        borderRadius: '8px',
        fontSize: '18px',
        lineHeight: '1.6',
        color: 'var(--text-primary)',
        marginBottom: '12px'
      }}>
        {tokens.map((t, idx) => {
          if (t.token.trim() === '') return <span key={idx}>{t.token}</span>;
          
          const chipClass = t.direction === 'neutral' ? 'token-chip neutral'
             : t.direction === 'fake'
               ? (t.weight > 0.8 ? 'token-chip fake-strong' : 'token-chip fake-weak')
               : (t.weight > 0.8 ? 'token-chip real-strong' : 'token-chip real-weak');
          
          return (
            <span key={idx} className={chipClass} style={{
              display: 'inline-block',
              margin: '0 2px',
              opacity: idx < visible ? 1 : 0
            }}>
              {t.token}
            </span>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-dim)' }}>
        <span>[ low influence ]</span>
        <div style={{ flex: 1, height: '6px', background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.4))`, borderRadius: '3px' }}></div>
        <span>[ high influence ]</span>
      </div>
    </div>
  );
};

export default TokenAttention;
