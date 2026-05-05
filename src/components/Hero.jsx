import { useEffect, useRef } from 'react';
import './Hero.css';

function Counter({ target, suffix }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const duration = 1800;
        const start = performance.now();
        const update = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-leaf" /> 100% Compostable &amp; Certified
          </div>
          <h1 className="hero-title">
            Tableware That's<br />
            <span>Good for Earth</span><br />
            &amp; Your Business
          </h1>
          <p className="hero-subtitle">
            EcoWare Solutions supplies premium biodegradable tableware to B2B buyers,
            wholesalers, and eco-conscious brands worldwide. Bulk orders, custom branding,
            global export — all in one trusted partner.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              <i className="fas fa-envelope" /> Get a Free Quote
            </a>
            <a href="#products" className="btn btn-outline">
              <i className="fas fa-box-open" /> Explore Products
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number"><Counter target={10} suffix="M+" /></div>
              <div className="stat-label">Units Supplied</div>
            </div>
            <div className="stat-item">
              <div className="stat-number"><Counter target={40} suffix="+" /></div>
              <div className="stat-label">Countries Served</div>
            </div>
            <div className="stat-item">
              <div className="stat-number"><Counter target={500} suffix="+" /></div>
              <div className="stat-label">Happy Clients</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card-stack">
            <div className="hero-card card-1">
              <div className="card-icon">🌿</div>
              <h4>100% Natural</h4>
              <p>Made from sugarcane, bamboo &amp; palm leaves.</p>
            </div>
            <div className="hero-card card-2">
              <div className="card-icon">🏭</div>
              <h4>ISO Certified</h4>
              <p>Food-safe manufacturing with third-party QA audits.</p>
            </div>
            <div className="hero-card card-3">
              <div className="card-icon">🌍</div>
              <h4>Global Export</h4>
              <p>EU, USA &amp; 40+ country-ready documentation.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
