import React from 'react';

const XAIShowcase = () => {
  return (
    <div>
      <h2 style={{ fontSize: '32px', marginBottom: '40px', textAlign: 'center' }}>Explainability — Seeing Inside XFakeNet</h2>
      
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        {/* Left: Grad-CAM */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h3 style={{ marginBottom: '16px', color: 'var(--text-muted)' }}>Grad-CAM: Image Features</h3>
          <p style={{ color: 'var(--text-dim)', marginBottom: '24px' }}>
            Visualising the final convolutional layer activations. Darker regions show where the ResNet-50 encoder focuses its attention.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Example 1 - Fake */}
            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
              <div style={{ height: '200px', position: 'relative', background: '#111' }}>
                <img src="https://i.imgur.com/L5372sA.jpeg" alt="Sensational image" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.style.display='none'}/>
                <div style={{
                  position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                  background: 'radial-gradient(circle at 70% 80%, rgba(255, 40, 40, 0.6) 0%, transparent 50%)',
                  mixBlendMode: 'screen'
                }}></div>
                <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'var(--accent-red)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>FAKE</div>
              </div>
              <div style={{ padding: '16px', fontSize: '14px', color: 'var(--text-dim)' }}>
                Model shows high concentrated activation on unnatural artefacts and text overlays.
              </div>
            </div>

            {/* Example 2 - Real */}
            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
              <div style={{ height: '200px', position: 'relative', background: '#111' }}>
                <img src="https://i.redd.it/6b22839x1z811.jpg" alt="Normal news image" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.style.display='none'} />
                <div style={{
                  position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                  background: 'radial-gradient(circle at 50% 50%, rgba(50, 150, 255, 0.3) 0%, transparent 60%)',
                  mixBlendMode: 'screen'
                }}></div>
                <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'var(--accent-green)', color: '#000', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>REAL</div>
              </div>
              <div style={{ padding: '16px', fontSize: '14px', color: 'var(--text-dim)' }}>
                Diffuse activation across the entire scene indicates no anomalous focal points.
              </div>
            </div>
          </div>
        </div>

        {/* Right: Token Attention */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h3 style={{ marginBottom: '16px', color: 'var(--text-muted)' }}>Token Attention: Text Features</h3>
          <p style={{ color: 'var(--text-dim)', marginBottom: '24px' }}>
            Attention weights from the bidirectional cross-modal layer. Darker highlights = stronger influence. Model learns linguistic deception markers.
          </p>

          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div>
              <div style={{ fontSize: '12px', color: 'var(--accent-red)', marginBottom: '4px' }}>Strong FAKE Signals</div>
              <div style={{ fontSize: '18px', padding: '12px', background: 'var(--bg-base)', borderRadius: '8px' }}>
                Man <span style={{ background: 'rgba(255, 75, 110, 0.9)', padding: '2px 4px', borderRadius: '4px' }}>kills</span> wife then <span style={{ background: 'rgba(255, 75, 110, 0.7)', padding: '2px 4px', borderRadius: '4px' }}>bribes</span> police
              </div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--accent-red)', marginBottom: '4px' }}>Clickbait FAKE Signals</div>
              <div style={{ fontSize: '18px', padding: '12px', background: 'var(--bg-base)', borderRadius: '8px' }}>
                <span style={{ background: 'rgba(255, 75, 110, 0.8)', padding: '2px 4px', borderRadius: '4px' }}>leaked</span> footage of <span style={{ background: 'rgba(255, 75, 110, 0.5)', padding: '2px 4px', borderRadius: '4px' }}>shocking</span> event
              </div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--accent-green)', marginBottom: '4px' }}>Strong REAL Signals</div>
              <div style={{ fontSize: '18px', padding: '12px', background: 'var(--bg-base)', borderRadius: '8px' }}>
                Wildfire <span style={{ background: 'rgba(50, 150, 255, 0.7)', padding: '2px 4px', borderRadius: '4px' }}>contained</span> after <span style={{ background: 'rgba(50, 150, 255, 0.5)', padding: '2px 4px', borderRadius: '4px' }}>overnight</span> rain
              </div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--accent-green)', marginBottom: '4px' }}>Neutral / Credible Signals</div>
              <div style={{ fontSize: '18px', padding: '12px', background: 'var(--bg-base)', borderRadius: '8px' }}>
                <span style={{ background: 'rgba(50, 150, 255, 0.6)', padding: '2px 4px', borderRadius: '4px' }}>official</span> <span style={{ background: 'rgba(50, 150, 255, 0.8)', padding: '2px 4px', borderRadius: '4px' }}>statement</span> about the budget
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default XAIShowcase;
