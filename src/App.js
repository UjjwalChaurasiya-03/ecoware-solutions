import Navbar   from './components/Navbar';
import Hero     from './components/Hero';
import Features from './components/Features';
import About    from './components/About';
import Products from './components/Products';
import Process  from './components/Process';
import Reviews  from './components/Reviews';
import Contact  from './components/Contact';
import Footer   from './components/Footer';

// CTA Strip
function CtaStrip() {
  return (
    <section style={{
      background: 'linear-gradient(120deg, #4f9a2e 0%, #1f4d20 100%)',
      padding: '80px 0', textAlign: 'center'
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ color: '#fff', marginBottom: 16, fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,3.5vw,3rem)' }}>
          Ready to Go Green at Scale?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.1rem', maxWidth: 520, margin: '0 auto 40px' }}>
          Get a customised quote within 24 hours. No commitment. No plastic — we promise.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#contact" className="btn btn-outline">
            <i className="fas fa-paper-plane" /> Request a Quote
          </a>
          <a href="tel:+911234567890" className="btn" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '2px solid rgba(255,255,255,0.5)' }}>
            <i className="fas fa-phone-alt" /> Call Us Now
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Products />
      <Process />
      <Reviews />
      <CtaStrip />
      <Contact />
      <Footer />
    </>
  );
}
