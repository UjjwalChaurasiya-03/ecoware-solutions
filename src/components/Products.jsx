import useScrollReveal from '../hooks/useScrollReveal';
import { products } from '../data';
import './Products.css';

export default function Products() {
  const ref = useScrollReveal();
  return (
    <section className="section" id="products">
      <div className="container">
        <div className="section-header reveal" ref={ref}>
          <span className="section-label">Our Products</span>
          <h2>Tableware for Every Occasion</h2>
          <p>From high-volume catering to premium retail gifting — browse our full range of certified compostable tableware.</p>
        </div>
        <div className="products-grid">
          {products.map((p, i) => <ProductCard key={i} {...p} delay={i * 80} />)}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ name, emoji, desc, badge, badgeColor, delay }) {
  const ref = useScrollReveal();
  return (
    <div className="product-card reveal" ref={ref} style={{ transitionDelay: `${delay}ms` }}>
      <div className="product-image">
        <span className="product-emoji">{emoji}</span>
      </div>
      <span className="product-badge" style={{ background: badgeColor }}>{badge}</span>
      <div className="product-info">
        <h3>{name}</h3>
        <p>{desc}</p>
        <a href="#contact" className="product-link">
          Request Quote <i className="fas fa-arrow-right" />
        </a>
      </div>
    </div>
  );
}
