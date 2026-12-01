const formatPrice = (n) => '\u20B9' + Number(n).toLocaleString('en-IN');

export default function CartDrawer({ items, count, total, onClose, onChange, onCheckout }) {
  return (
    <div className="ov" onClick={onClose}>
      <aside className="drw" onClick={(e) => e.stopPropagation()}>
        <div className="dh">
          <h3>Your Cart ({count})</h3>
          <button onClick={onClose}>x</button>
        </div>
        {items.length ? (
          <>
            {items.map((x) => (
              <div className="ci" key={x.id}>
                <img src={x.image} alt="" />
                <div>
                  <b>{x.name}</b>
                  <span>{formatPrice(x.price * x.qty)}</span>
                  <div className="qty">
                    <button onClick={() => onChange(x.id, -1)}>-</button>
                    {x.qty}
                    <button onClick={() => onChange(x.id, 1)}>+</button>
                    <button className="rmv" onClick={() => onChange(x.id, -99)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
            <div className="tot">
              <span>Total</span>
              <b>{formatPrice(total)}</b>
            </div>
            <button className="add chk" onClick={onCheckout}>Checkout</button>
          </>
        ) : (
          <p className="empty">Your cart is empty</p>
        )}
      </aside>
    </div>
  );
}