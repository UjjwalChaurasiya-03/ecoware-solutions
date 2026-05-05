import './Footer.css';

const quickLinks = ['home','features','about','products','process','reviews'];
const productLinks = ['Sugarcane Plates','Bamboo Cutlery','Areca Palm Bowls','Wooden Trays','Cornstarch Cups','Custom Packaging'];

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-top">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>🌿</span>
              <span>EcoWare <strong>Solutions</strong></span>
            </div>
            <p className="footer-tagline">Crafting a greener tomorrow, one plate at a time. Your trusted partner in sustainable tableware solutions since 2015.</p>
            <div className="footer-social">
              {[['fab fa-facebook-f','Facebook'],['fab fa-instagram','Instagram'],['fab fa-linkedin-in','LinkedIn'],['fab fa-x-twitter','Twitter']].map(([icon, label]) => (
                <a key={label} href="#footer" aria-label={label}><i className={icon} /></a>
              ))}
            </div>
          </div>

          <div className="footer-links-group">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map(l => (
                <li key={l}><a href={`#${l}`}>{l.charAt(0).toUpperCase() + l.slice(1)}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-links-group">
            <h4>Products</h4>
            <ul>
              {productLinks.map(p => <li key={p}><a href="#products">{p}</a></li>)}
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Us</h4>
            <ul className="contact-list">
              <li><i className="fas fa-map-marker-alt" /><span>Plot 42, Green Industrial Zone,<br />Pune, Maharashtra – 411001, India</span></li>
              <li><i className="fas fa-phone-alt" /><a href="tel:+911234567890">+91 12345 67890</a></li>
              <li><i className="fas fa-envelope" /><a href="mailto:hello@ecowaresolutions.com">hello@ecowaresolutions.com</a></li>
              <li><i className="fas fa-clock" /><span>Mon – Sat: 9:00 AM – 6:00 PM IST</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} EcoWare Solutions. All rights reserved.</p>
          <p>Designed with <span style={{color:'#7ec760'}}>♥</span> for the planet.</p>
        </div>
      </div>
    </footer>
  );
}
