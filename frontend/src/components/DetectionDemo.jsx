import React, { useState, useEffect } from 'react';
import { fetchPrediction } from '../utils/mockPredict';
import TokenAttention from './TokenAttention';
import GradCamPanel from './GradCamPanel';
import sampleData from '../data/sample_data.json';
import { Camera, CheckCircle } from 'lucide-react';

const QUICK_FAKE = [
  { text: "Secret government documents leaked exposing foreign cover-up by anonymous sources", img: "http://i.imgur.com/RDqHFe2.jpg" }
];
const QUICK_REAL = [
  { text: "FDA approves vaccine after peer-reviewed clinical trials confirmed by university researchers", img: "http://i.imgur.com/9Q8BVVK.jpg" }
];

const LoadingSequence = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = [
      { t: 0, s: 1 },
      { t: 400, s: 2 },
      { t: 800, s: 3 },
      { t: 1200, s: 4 },
      { t: 1600, s: 5 },
    ];
    let timers = sequence.map(sq => setTimeout(() => {
      setStep(sq.s);
      if (sq.s === 5) setTimeout(onComplete, 200);
    }, sq.t));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const steps = [
    "Tokenising input text...",
    "Running DistilBERT encoder...",
    "Extracting ResNet-50 features...",
    "Cross-modal attention fusion...",
    "Inference complete."
  ];

  return (
    <div className="loading-overlay" style={{ padding: '40px', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {steps.map((str, i) => (
        <div key={i} className="loading-step" style={{
          opacity: step > i ? 1 : 0,
          display: 'flex', alignItems: 'center', gap: '12px'
        }}>
          {step > i + 1 || (i === 4 && step === 5) ? (
            <span style={{ color: 'var(--accent-cyan)' }}>✓</span>
          ) : (
            <span style={{ color: 'var(--text-dim)' }}>⬡</span>
          )}
          <span style={{ color: step > i + 1 || (i === 4 && step === 5) ? 'var(--text-primary)' : 'var(--text-muted)' }}>{str}</span>
        </div>
      ))}
    </div>
  );
};

const TypingText = ({ text }) => {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    setDisplayed('');
    let i = 0;
    const t = setInterval(() => {
      setDisplayed(text.substring(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(t);
    }, 20);
    return () => clearInterval(t);
  }, [text]);

  return <span>{displayed}</span>;
};

const DetectionDemo = () => {
  const [text, setText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [debouncedImg, setDebouncedImg] = useState('');
  const [imgValid, setImgValid] = useState(false);
  const [imgLoading, setImgLoading] = useState(false);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [fakeIdx, setFakeIdx] = useState(0);
  const [realIdx, setRealIdx] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedImg(imageUrl);
      setImgValid(false);
      if (imageUrl) setImgLoading(true);
    }, 500);
    return () => clearTimeout(t);
  }, [imageUrl]);

  const runPrediction = async (txt, img) => {
    if (!txt.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetchPrediction(txt, img);
      setResult(res); 
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  useEffect(() => {
    window.__loadDemoData = (data) => {
      setText(data.clean_title || '');
      setImageUrl(data.hasImage ? data.image_url : '');
      runPrediction(data.clean_title || '', data.hasImage ? data.image_url : '');
    };
    return () => { delete window.__loadDemoData; };
  }, []);

  const handlePredict = () => runPrediction(text, imageUrl);

  const loadHardcoded = (type) => {
    const arr = type === 'FAKE' ? QUICK_FAKE : QUICK_REAL;
    const idx = type === 'FAKE' ? fakeIdx : realIdx;
    const item = arr[idx];
    if (type === 'FAKE') setFakeIdx((idx + 1) % arr.length);
    else setRealIdx((idx + 1) % arr.length);

    setText(item.text);
    setImageUrl(item.img);
    runPrediction(item.text, item.img);
  };

  const loadRandom = () => {
    let pool = sampleData.filter(d => d.clean_title);
    if (!pool.length) return;
    const item = pool[Math.floor(Math.random() * pool.length)];
    setText(item.clean_title);
    setImageUrl(item.hasImage ? item.image_url : '');
    runPrediction(item.clean_title, item.hasImage ? item.image_url : '');
  };

  return (
    <div>
      <h2 style={{ fontSize: '32px', marginBottom: '32px' }}>Analyse a News Post</h2>
      
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        {/* Input Panel */}
        <div style={{ flex: '1 1 450px' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: 'var(--text-muted)' }}>
                <span>Headline / Article Text</span>
              </label>
              <textarea 
                rows="4" 
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Paste context or a Reddit headline here..."
              ></textarea>
            </div>
            
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: 'var(--text-muted)' }}>
                Image URL (Optional)
                {imgValid && <span style={{ color: 'var(--accent-green)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle size={14} /> Image loaded</span>}
              </label>
              <input 
                type="text" 
                value={imageUrl}
                onChange={e => setImageUrl(e.target.value)}
                placeholder="https://i.redd.it/..."
              />
              {debouncedImg && (
                <div style={{ 
                  marginTop: '12px', height: '120px', borderRadius: '8px', overflow: 'hidden', 
                  border: '1px solid var(--border-glass)', background: 'var(--bg-base)', position: 'relative'
                }}>
                  <img 
                    src={debouncedImg} 
                    alt="Preview" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: imgValid ? 1 : 0, transition: 'opacity 200ms ease' }} 
                    onLoad={() => { setImgValid(true); setImgLoading(false); }}
                    onError={(e) => { e.target.style.display = 'none'; setImgValid(false); setImgLoading(false); }}
                  />
                  {(!imgValid && !imgLoading) && (
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)', background: 'rgba(0,0,0,0.2)' }}>
                      <div style={{ textAlign: 'center' }}>
                        <Camera size={24} style={{ margin: '0 auto 8px auto' }} />
                        <div style={{ fontSize: '12px' }}>Image unavailable</div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button className="btn btn-outline btn-small btn-secondary" onClick={() => loadHardcoded('REAL')}>Try Real Example</button>
              <button className="btn btn-outline btn-small btn-secondary" onClick={() => loadHardcoded('FAKE')}>Try Fake Example</button>
              <button className="btn btn-outline btn-small btn-secondary" onClick={loadRandom}>Random from Dataset</button>
            </div>
            
            <button 
              className="btn btn-primary" 
              onClick={handlePredict} 
              disabled={loading || !text}
              style={{
                width: '100%', 
                justifyContent: 'center', 
                height: '56px',
                animation: loading ? 'pulseGlow 1.5s infinite' : 'none'
              }}
            >
              {loading ? 'Analysing Model Weights...' : 'Analyse Post'}
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div style={{ flex: '1 1 500px', minHeight: '400px' }}>
          {loading ? (
             <div className="glass-card" style={{ height: '100%' }}>
               <LoadingSequence onComplete={() => setLoading(false)} />
             </div>
          ) : result ? (
            <div className="glass-card verdict-box-container">
              {/* Verdict Badge */}
              <div className={`verdict-box ${result.label === 'FAKE' ? 'fake' : 'real'}`}>
                <div className={`verdict-label ${result.label === 'FAKE' ? 'fake' : 'real'}`}>
                  <span className="verdict-dot">⬤</span> {result.label}
                </div>
              </div>

              {/* Confidence Bar */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Confidence</span>
                  <NumberCounter target={result.confidence * 100} />
                </div>
                
                <div className="confidence-bar-track">
                  <div className="confidence-bar-fill" style={{ width: `${result.confidence * 100}%` }}></div>
                  <div className="confidence-tick" style={{ left: result.label === 'REAL' ? `${result.confidence * 100}%` : `${(1 - result.confidence) * 100}%` }}></div>
                </div>

                {/* Secondary Threshold Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-dim)', marginBottom: '4px' }}>
                  <span>Fake probability</span>
                  <span>Real probability</span>
                </div>
              </div>

              <TokenAttention text={text} isFake={result.label === 'FAKE'} />
              
              {imgValid && (
                <GradCamPanel imageUrl={debouncedImg} type={result.label === 'FAKE' ? 'bottom-right' : 'diffuse'} />
              )}
              
              <div style={{ 
                marginTop: '24px', 
                paddingLeft: '16px',
                borderLeft: `3px solid ${result.label === 'REAL' ? 'var(--accent-green)' : 'var(--accent-red)'}`,
                fontFamily: 'IBM Plex Mono, Courier New, monospace',
                fontSize: '14px',
                color: 'var(--text-primary)',
                background: 'rgba(0,0,0,0.2)',
                padding: '16px',
                borderRadius: '0 8px 8px 0'
              }}>
                <TypingText text={
                  result.label === 'FAKE' 
                    ? `> Strong signals detected.\n> Image attention concentrated in localised region inconsistent with headline claim.\n> Confidence: ${(result.confidence*100).toFixed(1)}%.`
                    : `> Text-image signals align.\n> Headline language matches credible news patterns.\n> Diffuse image activation — no localised anomaly.\n> Confidence: ${(result.confidence*100).toFixed(1)}%.`
                } />
              </div>

            </div>
          ) : (
             <div style={{
              height: '100%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px dashed var(--border-glass)', borderRadius: '16px',
              color: 'var(--text-dim)', textAlign: 'center', padding: '40px'
            }}>
              Enter text and run prediction to see multimodal analysis results here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const NumberCounter = ({ target }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime = null;
    const dur = 800;
    const animate = (time) => {
      if (!startTime) startTime = time;
      const prog = Math.min((time - startTime) / dur, 1);
      setCount(prog * target);
      if (prog < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target]);
  return <span className="mono">{count.toFixed(1)}%</span>;
};

export default DetectionDemo;
