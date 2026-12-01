import ProductCard from './ProductCard';

export default function Products({ list, category, query, clear, onAdd }) {
  return (
    <section id="products" style={{ paddingTop: 10 }}>
      <h2>{category || 'Featured Products'}</h2>
      {(category || query) && (
        <p style={{ textAlign: 'center', marginTop: -14 }}>
          <button className="add" onClick={clear}>Clear filter ✕</button>
        </p>
      )}
      <div className="grid">
        {list.length ? (
          list.map((p) => <ProductCard key={p.id} product={p} onAdd={onAdd} />)
        ) : (
          <p style={{ textAlign: 'center', gridColumn: '1/-1' }}>
            No products found. <a href="#" onClick={(e) => { e.preventDefault(); clear(); }}>Show all</a>
          </p>
        )}
      </div>
    </section>
  );
}
