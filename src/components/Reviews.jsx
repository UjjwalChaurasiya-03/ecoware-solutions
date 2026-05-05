import useScrollReveal from '../hooks/useScrollReveal';
import { testimonials } from '../data';
import './Reviews.css';

export default function Reviews() {
  const ref = useScrollReveal();
  return (
    <section className="section section-alt" id="reviews">
      <div className="container">
        <div className="section-header reveal" ref={ref}>
          <span className="section-label">Testimonials</span>
          <h2>Trusted by Businesses Worldwide</h2>
          <p>Don't take our word for it — hear from the brands and buyers who rely on us every day.</p>
        </div>
        <div className="reviews-grid">
          {testimonials.map((t, i) => <ReviewCard key={i} {...t} delay={i * 120} />)}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ name, role, rating, text, initials, delay }) {
  const ref = useScrollReveal();
  return (
    <div className="review-card reveal" ref={ref} style={{ transitionDelay: `${delay}ms` }}>
      <div className="review-stars">
        {Array.from({ length: rating }).map((_, i) => <i key={i} className="fas fa-star" />)}
      </div>
      <p className="review-text">{text}</p>
      <div className="review-author">
        <div className="author-avatar">{initials}</div>
        <div className="author-info">
          <div className="name">{name}</div>
          <div className="role">{role}</div>
        </div>
      </div>
    </div>
  );
}
