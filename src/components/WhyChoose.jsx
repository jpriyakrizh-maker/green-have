import { whyItems, gallery } from '../data/content';

export default function WhyChoose() {
  return (
    <section className="why" id="why" style={{ marginTop: 46 }}>
      <h2>Why Choose Us</h2>
      <div className="feat">
        {whyItems.map((w) => <span key={w.text}>{w.icon} {w.text}</span>)}
      </div>
      <div className="three">
        {gallery.map((src, i) => <img key={i} src={src} alt="gardening" />)}
      </div>
    </section>
  );
}
