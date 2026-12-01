import { footerLinks, socials } from '../data/content';

export default function Footer({ onLink }) {
  return (
    <footer id="contact">
      <div className="fin">
        <div className="flogo">🌱 GreenHaven<small>Premium plants, tools and outdoor essentials to help you bring nature home.</small></div>
        <div className="fg">
          {footerLinks.map((col) => (
            <div key={col.heading}>
              <h5>{col.heading}</h5>
              {col.links.map((l) => <span key={l.label} onClick={() => onLink(l)}>{l.label}</span>)}
            </div>
          ))}
          <div>
            <h5>Follow Us</h5>
            {socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
          </div>
        </div>
        <div className="copy">🌱 GreenHaven © 2026</div>
      </div>
    </footer>
  );
}
