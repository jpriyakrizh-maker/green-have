import { testimonials } from '../data/content';

export default function Testimonials() {
  return (
    <section>
      <h2>Testimonials</h2>
      <div className="grid" style={{ maxWidth: 900 }}>
        {testimonials.map((t) => (
          <div className="card tc" key={t.name}>
            <img src={t.image} alt="customer" />
            <div><span className="stars">★★★★★</span><p>{t.text}</p><b>– {t.name}</b></div>
          </div>
        ))}
      </div>
    </section>
  );
}
