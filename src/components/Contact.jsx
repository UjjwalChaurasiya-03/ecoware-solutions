import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Contact.css';

export default function Contact() {
  const ref = useScrollReveal();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', company:'', product:'', message:'' });

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-header reveal" ref={ref}>
          <span className="section-label">Get in Touch</span>
          <h2>Request a Free Quote</h2>
          <p>Fill in your requirements and our team will get back to you within one business day.</p>
        </div>

        {sent ? (
          <div className="form-success">
            <div className="success-icon">✅</div>
            <h3>Request Received!</h3>
            <p>Thank you! Our team will contact you within 24 hours.</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Your Name *</label>
                <input type="text" name="name" required placeholder="John Smith" value={form.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input type="email" name="email" required placeholder="john@company.com" value={form.email} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Company Name</label>
                <input type="text" name="company" placeholder="Your Company Ltd." value={form.company} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Product Interest</label>
                <select name="product" value={form.product} onChange={handleChange}>
                  <option value="">Select a product…</option>
                  <option>Sugarcane Bagasse Plates</option>
                  <option>Bamboo Cutlery Sets</option>
                  <option>Areca Palm Bowls</option>
                  <option>Wooden Serving Trays</option>
                  <option>Cornstarch PLA Cups</option>
                  <option>Custom Packaging</option>
                  <option>Multiple / Other</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Message / Requirements *</label>
              <textarea name="message" required rows="5" placeholder="Describe your requirements, estimated order quantity, and delivery location…" value={form.message} onChange={handleChange} />
            </div>
            <button type="submit" className="btn btn-submit" disabled={loading}>
              {loading ? <><i className="fas fa-spinner fa-spin" /> Sending…</> : <><i className="fas fa-paper-plane" /> Send My Request</>}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
