import React, { useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import PipelineDiagram from './components/PipelineDiagram';
import DetectionDemo from './components/DetectionDemo';
import DatasetExplorer from './components/DatasetExplorer';
import AblationChart from './components/AblationChart';
import XAIShowcase from './components/XAIShowcase';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState('dark');

  // Nav scroll behavior
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for scroll animations (Fix 8)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.fade-in-section').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleScrollToDemo = () => {
    document.getElementById('demo-section').scrollIntoView({ behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="app-wrapper">
      {/* Fixed top bar (Fix 9) */}
      <nav style={{
        position: 'fixed',
        top: 0, width: '100%',
        background: scrolled ? 'var(--bg-panel)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: `1px solid ${scrolled ? 'var(--border-glass)' : 'transparent'}`,
        boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.4)' : 'none',
        zIndex: 100,
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        justifyContent: 'space-between',
        transition: 'all 300ms ease'
      }}>
        <div style={{ fontSize: '20px', fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}>
          <span style={{ color: 'var(--accent-cyan)' }}>X</span>FakeNet
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {['Fakeddit', 'DistilBERT', 'ResNet-50', 'F1 0.8909'].map(badge => (
            <span key={badge} className="nav-badge" style={{
              background: 'var(--bg-glass-1)',
              border: '1px solid var(--border-glass)',
              borderRadius: '20px',
              padding: '4px 12px',
              fontSize: '12px',
              color: 'var(--text-muted)'
            }}>
              {badge}
            </span>
          ))}
          <button onClick={toggleTheme} style={{
            background: 'var(--bg-glass-1)', border: '1px solid var(--border-glass)', 
            color: 'var(--text-primary)', padding: '4px 12px', borderRadius: '20px', cursor: 'pointer', fontSize: '12px'
          }}>
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ paddingTop: '64px', position: 'relative', zIndex: 1 }}>
        <section className="fade-in-section stagger-1">
          <HeroSection onTryDemo={handleScrollToDemo} />
        </section>

        <section className="fade-in-section stagger-2 container">
          <PipelineDiagram />
        </section>

        <section id="demo-section" className="fade-in-section stagger-3 container">
          <DetectionDemo />
        </section>

        <section className="fade-in-section stagger-4 container">
          <DatasetExplorer />
        </section>

        <section className="fade-in-section stagger-5 container">
          <AblationChart />
        </section>

        <section className="fade-in-section stagger-1 container">
          <XAIShowcase />
        </section>
      </main>

      {/* Footer */}
      <footer style={{
        marginTop: '80px',
        borderTop: '1px solid var(--border-glass)',
        padding: '40px 24px',
        background: 'rgba(0,0,0,0.3)',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '24px'
      }}>
        <div>
          <p style={{ margin: '0 0 8px 0', color: 'var(--text-primary)' }}>
            Pranav Achanta · Sambhavit Anand · Chirag Mishra · Khushi Nagelia · Adi Shree
          </p>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '14px' }}>
            Course: CSS 2203 — IAI Project Work<br/>
            Institution: Manipal Institute of Technology, MAHE<br/>
            April 2026
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          {['MIT License', 'Fakeddit', 'arXiv'].map(badge => (
            <span key={badge} style={{
              background: 'var(--bg-glass-1)',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              color: 'var(--text-dim)'
            }}>
              {badge}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}

export default App;
