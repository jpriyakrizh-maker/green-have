import { navLinks } from '../data/content';

export default function Navbar({ count, query, setQuery, goTo, openCart }) {
  return (
    <nav className="nav" id="top">
      <div className="logo" onClick={() => goTo('top')}>🌱 GreenHaven</div>
      <ul>
        {navLinks.map((l, i) => (
          <li key={l.label} className={i ? '' : 'on'} onClick={() => goTo(l.target, l.category)}>{l.label}</li>
        ))}
      </ul>
      <input className="search" placeholder="Search products" value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && goTo('products')} />
      <div className="cart" onClick={openCart}>🛒<b>{count}</b></div>
    </nav>
  );
}
