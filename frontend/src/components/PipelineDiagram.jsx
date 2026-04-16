import React from 'react';
import { Type, Image as ImageIcon, GitMerge, CheckCircle } from 'lucide-react';

const PipelineDiagram = () => {
  return (
    <div>
      <h2 style={{ fontSize: '32px', marginBottom: '40px', textAlign: 'center' }}>How XFakeNet Works</h2>
      
      <div style={{ overflowX: 'auto', paddingBottom: '20px' }}>
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          minWidth: '800px',
          padding: '20px 0',
          position: 'relative'
        }}>
          {/* Animated Connecting Lines (Fix 5) */}
          <div className="arrow-line" style={{ 
            position: 'absolute', top: '50%', left: 0, width: '100%', height: '4px', zIndex: -1, transform: 'translateY(-50%)' 
          }}></div>
          
          {/* Node: Input */}
          <NodeCard icon="📄" title="News Post" dim="Text + Image" />
          
          {/* Node: Encoders */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <NodeCard icon={<Type size={20} color="var(--accent-purple)"/>} title="DistilBERT" dim="768-d" />
            <NodeCard icon={<ImageIcon size={20} color="var(--accent-purple)"/>} title="ResNet-50" dim="768-d" />
          </div>

          {/* Node: Fusion */}
          <NodeCard icon={<GitMerge size={20} color="var(--accent-cyan)"/>} title="Cross-Modal Attention" dim="3072-d" highlight />

          {/* Node: Output */}
          <NodeCard icon={<CheckCircle size={20} color="var(--accent-green)"/>} title="Verdict" dim="Real / Fake" />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '24px', marginTop: '40px', flexWrap: 'wrap' }}>
        <div className="glass-card glass-glow-hover stagger-1" style={{ flex: 1, minWidth: '300px' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '8px', fontSize: '14px' }}>Ablation: Early Fusion</div>
          <div style={{ fontSize: '18px', marginBottom: '8px' }}>
            Simple Concat — <span className="monospace" style={{ color: 'var(--text-primary)' }}>F1: 0.8676</span>
          </div>
          <div style={{ color: 'var(--text-dim)', fontSize: '14px' }}>No direct modality interaction. Models process features independently until the final layer.</div>
        </div>
        <div className="glass-card glass-glow-cyan stagger-2" style={{ flex: 1, minWidth: '300px' }}>
          <div style={{ color: 'var(--accent-cyan)', marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>XFakeNet (Ours)</div>
          <div style={{ fontSize: '18px', marginBottom: '8px' }}>
            Cross-Modal Attention — <span className="monospace" style={{ color: 'var(--text-primary)' }}>F1: 0.8909 ✓</span>
          </div>
          <div style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Text attends to image, image attends to text. Allows model to find contradicting signals between modalities.</div>
        </div>
      </div>
    </div>
  );
};

const NodeCard = ({ icon, title, dim, highlight }) => (
  <div className={`glass-card pipeline-node-hover ${highlight ? 'glass-glow-cyan' : ''}`} style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    background: 'var(--bg-panel)',
    minWidth: '150px',
    textAlign: 'center'
  }}>
    <div style={{ fontSize: '24px' }}>{icon}</div>
    <div style={{ fontWeight: 500 }}>{title}</div>
    <div className="monospace" style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{dim}</div>
  </div>
);

export default PipelineDiagram;
