import useScrollReveal from '../hooks/useScrollReveal';
import './About.css';

export default function About() {
  const r1 = useScrollReveal(), r2 = useScrollReveal();
  return (
    <section className="section section-alt" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrap reveal" ref={r1}>
            <div className="about-illustration">
              <div className="illus-icon">🌱</div>
              <div className="illus-badges">
                <div className="illus-badge"><div className="num">2015</div><div className="lbl">Year Founded</div></div>
                <div className="illus-badge"><div className="num">ISO 9001</div><div className="lbl">Certified</div></div>
              </div>
            </div>
            <div className="about-float-badge">
              <div className="num">98%</div>
              <p>Client Retention Rate</p>
            </div>
          </div>

          <div className="about-content reveal" ref={r2}>
            <span className="section-label">About EcoWare</span>
            <h2>A Decade of Sustainable Innovation</h2>
            <p>Founded in 2015 in Pune, India, EcoWare Solutions began with a simple conviction: the food industry doesn't have to leave a trail of plastic waste. We partnered with farmers and material scientists to develop tableware that is equally at home in a five-star hotel as it is in a busy street-food market.</p>
            <p style={{marginTop:'14px'}}>Today, we operate two ISO 9001-certified manufacturing facilities and supply to over 500 clients across hospitality, retail, airline catering, and corporate gifting sectors worldwide. Every product decomposes within 90 days.</p>
            <div className="mission-box">
              <p>"Our mission is to make sustainable packaging the easiest, most affordable choice for every business — not a premium compromise."</p>
            </div>
            <div className="about-certifications">
              {['ISO 9001:2015','USDA BioPreferred','EU EN 13432','SGS Certified'].map(c => (
                <span key={c} className="cert-badge"><i className="fas fa-certificate" /> {c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
