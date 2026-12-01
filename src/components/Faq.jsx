import { useState } from 'react';
import { faqs } from '../data/content';

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq">
      <h2>Frequently Asked Questions</h2>
      <div className="faq">
        {faqs.map((f, i) => (
          <div className="q" key={f.q}>
            <button onClick={() => setOpen(open === i ? -1 : i)}>{f.q}<span>{open === i ? '−' : '+'}</span></button>
            {open === i && <p>{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
