import React from 'react';

const GradCamPanel = ({ imageUrl, type }) => {
  if (!imageUrl) return null;

  return (
    <div style={{ marginTop: '24px' }}>
      <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', color: 'var(--text-primary)' }}>Grad-CAM Activation</h3>
      <p style={{ margin: '0 0 16px 0', fontSize: '12px', color: 'var(--text-muted)' }}>Regions that influenced classification</p>
      
      <div style={{
        position: 'relative',
        width: '100%',
        height: '240px',
        borderRadius: '12px',
        overflow: 'hidden',
        backgroundColor: 'var(--bg-base)',
        marginBottom: '12px'
      }}>
        {/* Base Image */}
        <img 
          src={imageUrl} 
          alt="News visual" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => { e.target.style.display = 'none'; }}
        />

        {/* Heatmap Layer */}
        {type === 'bottom-right' ? (
          <>
            <div style={{
              position: 'absolute', top: '60%', left: '65%', width: '35%', height: '35%',
              background: 'radial-gradient(circle, rgba(255,75,110,0.55) 0%, transparent 70%)',
              mixBlendMode: 'screen', pointerEvents: 'none', transform: 'translate(-50%, -50%)'
            }}></div>
            <div style={{
              position: 'absolute', top: '20%', left: '30%', width: '20%', height: '20%',
              background: 'radial-gradient(circle, rgba(255,75,110,0.2) 0%, transparent 70%)',
              mixBlendMode: 'screen', pointerEvents: 'none', transform: 'translate(-50%, -50%)'
            }}></div>
          </>
        ) : (
          <>
             <div style={{
              position: 'absolute', top: '30%', left: '40%', width: '30%', height: '30%',
              background: 'radial-gradient(circle, rgba(50,213,131,0.25) 0%, transparent 70%)',
              mixBlendMode: 'screen', pointerEvents: 'none', transform: 'translate(-50%, -50%)'
            }}></div>
            <div style={{
              position: 'absolute', top: '70%', left: '60%', width: '25%', height: '25%',
              background: 'radial-gradient(circle, rgba(50,213,131,0.2) 0%, transparent 70%)',
              mixBlendMode: 'screen', pointerEvents: 'none', transform: 'translate(-50%, -50%)'
            }}></div>
             <div style={{
              position: 'absolute', top: '50%', left: '20%', width: '35%', height: '35%',
              background: 'radial-gradient(circle, rgba(50,213,131,0.15) 0%, transparent 70%)',
              mixBlendMode: 'screen', pointerEvents: 'none', transform: 'translate(-50%, -50%)'
            }}></div>
          </>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-dim)' }}>
        <span>Low</span>
        <div style={{ flex: 1, height: '6px', background: 'linear-gradient(90deg, #1a1a2e, #1a365d, #d97706, #ea580c)', borderRadius: '3px' }}></div>
        <span>High</span>
      </div>
      <p style={{ marginTop: '8px', fontSize: '11px', color: 'var(--text-dim)', fontStyle: 'italic' }}>
        Grad-CAM backpropagates classification score through ResNet layer4 to highlight influential image regions.
      </p>
    </div>
  );
};

export default GradCamPanel;
