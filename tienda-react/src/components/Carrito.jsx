function Carrito({ items, onQuitar }) {
  const total = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

  return (
    <section className="carrito">
      <h2>🛒 Tu carrito</h2>

      {items.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="item-carrito">
              <span>{item.nombre} x {item.cantidad}</span>
              <span>${(item.precio * item.cantidad).toLocaleString("es-AR")}</span>
              <button onClick={() => onQuitar(item.id)}>🗑</button>
            </div>
          ))}
          <p><strong>Total: ${total.toLocaleString("es-AR")}</strong></p>
        </>
      )}
    </section>
  );
}

export default Carrito;
