import './Cart.css';

function Cart({ cart, setCart }) {
  const itemCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);
  const subtotal = cart.reduce(
    (total, item) => total + Number(item.cost) * (item.quantity || 1),
    0
  );

  function updateQuantity(id, amount) {
    setCart((currentCart) =>
      currentCart.flatMap((item) => {
        if (item.id !== id) {
          return [item];
        }

        const quantity = (item.quantity || 1) + amount;
        return quantity > 0 ? [{ ...item, quantity }] : [];
      })
    );
  }

  return (
    <main className="cart-page">
      <header className="cart-header">
        <div>
          <p className="cart-eyebrow">Crumb &amp; Co.</p>
          <h1 className="cart-title">Your cart</h1>
        </div>
        <span className="cart-count">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </span>
      </header>

      {cart.length === 0 ? (
        <p className="cart-empty">Your cart is empty. Add something delicious to get started.</p>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Items in your cart">
            {cart.map((item) => {
              const quantity = item.quantity || 1;

              return (
                <article className="cart-card" key={item.id}>
                  <img className="cart-image" src={item.image} alt={item.name} />
                  <div className="cart-item-details">
                    <div className="cart-item-heading">
                      <h2 className="cart-item-name">{item.name}</h2>
                      <p className="cart-item-price">₹{item.cost} each</p>
                    </div>
                    <div className="cart-item-actions">
                      <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          −
                        </button>
                        <span aria-live="polite">{quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                      <p className="cart-line-total">₹{Number(item.cost) * quantity}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          <aside className="cart-summary" aria-labelledby="cart-summary-title">
            <h2 id="cart-summary-title">Order summary</h2>
            <ul className="cart-summary-items">
              {cart.map((item) => {
                const quantity = item.quantity || 1;

                return (
                  <li key={item.id}>
                    <div>
                      <span>{item.name}</span>
                      <small>{quantity} × ₹{item.cost}</small>
                    </div>
                    <strong>₹{Number(item.cost) * quantity}</strong>
                  </li>
                );
              })}
            </ul>
            <div className="cart-summary-total">
              <span>Total</span>
              <strong>₹{subtotal}</strong>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
