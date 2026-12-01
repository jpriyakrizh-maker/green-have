const formatPrice = (n) => '\u20B9' + Number(n).toLocaleString('en-IN');

export default function ProductCard({ product, onAdd }) {
  const { name, price, rating, image, badge } = product;
  const full = Math.round(rating);
  return (
    <div className="card pc">
      {badge && <em className="bd">{badge}</em>}
      <button className="hrt" onClick={(e) => e.currentTarget.classList.toggle('on')}>♥</button>
      <img src={image} alt={name} />
      <h4>{name}</h4>
      <span className="stars">{'★'.repeat(full)}{'☆'.repeat(5 - full)} <span style={{ color: 'var(--mut)' }}>{rating}</span></span>
      <div className="row">
        {formatPrice(price)}
        <button className="add" onClick={() => onAdd(product)}>Add to Cart</button>
      </div>
    </div>
  );
}