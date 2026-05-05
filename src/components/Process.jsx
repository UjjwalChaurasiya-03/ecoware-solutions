import useScrollReveal from '../hooks/useScrollReveal';
import { processSteps } from '../data';
import './Process.css';

export default function Process() {
  const ref = useScrollReveal();
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <div className="section-header reveal" ref={ref}>
          <span className="section-label">How We Work</span>
          <h2>Simple, Transparent, Reliable</h2>
          <p>From your first inquiry to final delivery, every step is handled with care and precision.</p>
        </div>
        <div className="process-track">
          {processSteps.map((s, i) => <ProcessStep key={i} {...s} delay={i * 120} />)}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ num, title, desc, delay }) {
  const ref = useScrollReveal();
  return (
    <div className="process-step reveal" ref={ref} style={{ transitionDelay: `${delay}ms` }}>
      <div className="step-circle"><span className="step-num">{num}</span></div>
      <div>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}
