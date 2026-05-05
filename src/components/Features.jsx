import useScrollReveal from '../hooks/useScrollReveal';
import { features } from '../data';
import './Features.css';

export default function Features() {
  const ref = useScrollReveal();
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-header reveal" ref={ref}>
          <span className="section-label">Why Choose Us</span>
          <h2>Built for Businesses That Care</h2>
          <p>Every product, every batch, every delivery — designed with your operational needs and the planet's future in mind.</p>
        </div>
        <div className="features-grid">
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, desc, delay }) {
  const ref = useScrollReveal();
  return (
    <div className="feature-card reveal" ref={ref} style={{ transitionDelay: `${delay}ms` }}>
      <div className="feature-icon"><i className={`fas ${icon}`} /></div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
