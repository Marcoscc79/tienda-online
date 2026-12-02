const precio = 15000;
const cantidad = 3;
const stock = 5;
const cupon = "VERANO";

if (cantidad > stock) {
  console.log("No hay stock suficiente");
} else {
  let subtotal = precio * cantidad;

  // Descuento por cantidad
  if (cantidad >= 3) {
    subtotal = subtotal * 0.9;
  }

  // Cupón
  if (cupon === "VERANO") {
    subtotal = subtotal - 2000;
  }

  const envio = subtotal >= 50000 ? 0 : 3500;
  const total = subtotal + envio;

  console.log(`Subtotal: $${subtotal}`);
  console.log(`Envío: ${envio === 0 ? "gratis" : "$" + envio}`);
  console.log(`Total: $${total}`);
}

const IVA = 0.21;
const conIva = (precio) => precio * (1 + IVA);

const productos = [
  {
    id: 1,
    nombre: "Zapatillas Urbanas",
    precio: 25000,
    stock: 8,
    categoria: "Calzado",
    imagen: "https://placehold.co/300x200?text=Zapatillas",
  },
  {
    id: 2,
    nombre: "Remera Básica",
    precio: 9000,
    stock: 20,
    categoria: "Ropa",
    imagen: "https://placehold.co/300x200?text=Remera",
  },
  {
    id: 3,
    nombre: "Mochila",
    precio: 18000,
    stock: 0,
    categoria: "Accesorios",
    imagen: "https://placehold.co/300x200?text=Mochila",
  },
  {
    id: 4,
    nombre: "Medias",
    precio: 5000,
    stock: 52,
    categoria: "Accesorios",
    imagen: "https://placehold.co/300x200?text=Medias"
  }
];

const disponibles = productos.filter((p) => p.stock > 0);
disponibles.forEach((p) => {
  console.log(`${p.nombre} - $${conIva(p.precio)} (stock: ${p.stock})`);
});
const accesorios = productos.filter((p) => p.categoria === "Accesorios");
console.log(
  "Accesorios:",
  accesorios.map((p) => p.nombre),
);

const formatearPrecio = (precio) => `$${precio.toLocaleString("es-AR")}`;
const contenedor = document.querySelector("#lista-productos");
const mostrarProductos = (lista) => {
contenedor.innerHTML = ""; // limpia antes de dibujar
lista.forEach((producto) => {
const tarjeta = document.createElement("article");
tarjeta.classList.add("producto");
if (producto.stock === 0) {
tarjeta.classList.add("agotado");
}
tarjeta.innerHTML = `
<a href="producto.html">
<img src="${producto.imagen}" alt="${producto.nombre}">
</a>
<h3><a href="producto.html">${producto.nombre}</a></h3>
<p class="precio">${formatearPrecio(producto.precio)}</p>
<p>${producto.stock > 0 ? "Stock: " + producto.stock : "Sin stock"}</p>
<button class="boton" data-id="${producto.id}">Agregar al carrito</button>
`;
contenedor.appendChild(tarjeta);
});
};
if (contenedor) mostrarProductos(productos);

// =============================================
// CLASE: EVENTOS
// Para activar un ejercicio, borrar su /* y su */
// =============================================

// ----- Ejercicio 1: addEventListener (click en un botón) -----
// Antes: descomentar el botón "comprar" en index.html

const boton = document.querySelector("#comprar");

if (boton) {
  boton.addEventListener("click", () => {
    console.log("¡Compraste!");
  });
}


// ----- Ejercicio 2: el objeto event y event.target -----

document.addEventListener("click", (event) => {
  console.log(event.target); // el elemento exacto donde se hizo click
  console.log(event.target.tagName); // "BUTTON", "H3", "IMG", etc.
});


// ----- Ejercicio 3: formulario de contacto y preventDefault -----
// Antes:
//  a) En contacto.html: agregar el id, y descomentar el <p> y el <script>
//  b) Acá arriba, cambiar  mostrarProductos(productos);
//     por  if (contenedor) mostrarProductos(productos);
//     (en contacto.html no existe #lista-productos)

const formulario = document.querySelector("#form-contacto");
const respuesta = document.querySelector("#respuesta");

if (formulario) {
  formulario.addEventListener("submit", (event) => {
    event.preventDefault(); // evita la recarga

    const nombre = document.querySelector("#nombre").value;
    respuesta.textContent = "Gracias " + nombre + " te esperamos pronto";
    formulario.reset(); // vacía los campos
  });
}


// ----- Ejercicio 4: búsqueda en tiempo real (evento input) -----
// Antes: descomentar el div "filtros" en index.html

const buscador = document.querySelector("#buscador");

if (buscador) {
  buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    const resultado = productos.filter((p) =>
      p.nombre.toLowerCase().includes(texto),
    );

    mostrarProductos(resultado);
  });
}


// ----- Ejercicio 5: filtro por categoría (evento change) -----
// Usa la constante "buscador" del ejercicio 4

const selectCategoria = document.querySelector("#categoria");

const aplicarFiltros = () => {
  const texto = buscador.value.toLowerCase();
  const categoria = selectCategoria.value;

  const resultado = productos.filter((p) => {
    const coincideTexto = p.nombre.toLowerCase().includes(texto);
    const coincideCategoria =
      categoria === "todas" || p.categoria === categoria;
    return coincideTexto && coincideCategoria;
  });

  mostrarProductos(resultado);
};

if (selectCategoria) {
  buscador.addEventListener("input", aplicarFiltros);
  selectCategoria.addEventListener("change", aplicarFiltros);
}


// ----- Ejercicio 6: delegación de eventos (botones de las tarjetas) -----
// Usa la constante "contenedor" que ya existe: no volver a declararla

if (contenedor) {
  contenedor.addEventListener("click", (event) => {
    if (event.target.matches(".boton")) {
      const id = Number(event.target.dataset.id); // lee data-id
      console.log("Agregar producto", id);
    }
  });
}
