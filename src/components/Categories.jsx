import { categories } from '../data/categories';

export default function Categories({ active, onSelect }) {
  return (
    <section id="categories" style={{ paddingTop: 10 }}>
      <h2>Featured Categories</h2>
      <div className="cats">
        {categories.map((c) => (
          <div key={c.name} className={'cat' + (active === c.name ? ' act' : '')} onClick={() => onSelect(c.name)}>
            <div className="ring"><img src={c.image} alt={c.name} /></div>
            {c.name}
          </div>
        ))}
      </div>
    </section>
  );
}
