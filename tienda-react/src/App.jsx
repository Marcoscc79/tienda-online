import { useState } from "react";
import TarjetaProducto from "./components/TarjetaProducto";
import Carrito from "./components/Carrito";

const productos = [
  { id: 1, nombre: "Zapatillas Urbanas", precio: 25000, stock: 8, imagen: "https://placehold.co/300x200?text=Zapatillas" },
  { id: 2, nombre: "Remera Básica", precio: 9000, stock: 20, imagen: "https://placehold.co/300x200?text=Remera" },
  { id: 3, nombre: "Mochila", precio: 18000, stock: 0, imagen: "https://placehold.co/300x200?text=Mochila" },
];

function App() {
  const [carrito, setCarrito] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const agregarAlCarrito = (producto) => {
    const existe = carrito.find((item) => item.id === producto.id);

    if (existe) {
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id && item.cantidad < producto.stock
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const quitarDelCarrito = (id) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  const filtrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <>
      <header>
        <h1>Mi Tienda</h1>
        <span>🛒 {carrito.length}</span>
      </header>

      <main>
        <input
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar productos..."
        />

        <section className="productos">
          {filtrados.map((p) => (
            <TarjetaProducto key={p.id} producto={p} onAgregar={agregarAlCarrito} />
          ))}
        </section>

        <Carrito items={carrito} onQuitar={quitarDelCarrito} />
      </main>
    </>
  );
}

export default App;
