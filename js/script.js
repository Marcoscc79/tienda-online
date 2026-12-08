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


// =============================================
// CLASE 16: CARRITO DE COMPRAS
// Para activar un ejercicio, borrar su /* y su */
// Hacerlos EN ORDEN: cada uno usa lo del anterior.
// Guía completa: PASO_A_PASO_CLASE_16.md
// =============================================

// ----- Ejercicio 1: el carrito es un array de objetos -----
// Cada item del carrito guarda: id, nombre, precio y cantidad.
// Si el producto ya está en el carrito, NO lo duplicamos: sumamos 1 a su cantidad.

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const agregarAlCarrito = (id) => {
  // find devuelve el primer producto que cumple la condición (o undefined)
  const producto = productos.find((p) => p.id === id);

  // Si no existe o no tiene stock, salimos de la función
  if (!producto || producto.stock === 0) return;

  // ¿Ya está en el carrito?
  const item = carrito.find((i) => i.id === id);

  if (item) {
    // Ya estaba: sumamos 1, pero sin pasarnos del stock
    if (item.cantidad < producto.stock) item.cantidad++;
  } else {
    // No estaba: lo agregamos con cantidad 1
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1,
    });
  }

  mostrarCarrito();
};


// ----- Ejercicio 2: conectar los botones "Agregar al carrito" -----
// Usa la delegación de eventos (igual que el Ejercicio 6 de Eventos).
// Podés borrar el console.log("Agregar producto", id) de aquel ejercicio.

if (contenedor) {
  contenedor.addEventListener("click", (event) => {
    if (event.target.matches(".boton")) {
      const id = Number(event.target.dataset.id);
      agregarAlCarrito(id);
    }
  });
}


// ----- Ejercicio 3: dibujar el carrito en pantalla y calcular el total -----
// Antes: descomentar el <aside id="carrito"> y el contador del menú en index.html
// Después: en agregarAlCarrito, reemplazar  console.log(carrito);
//          por  mostrarCarrito();

const listaCarrito = document.querySelector("#carrito-items");
const totalCarrito = document.querySelector("#carrito-total");
const contadorCarrito = document.querySelector("#contador-carrito");

// reduce recorre el array acumulando un valor (acá, la suma de precio x cantidad)
const calcularTotal = () =>
  carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

// Cantidad total de unidades (no de productos distintos)
const contarUnidades = () => carrito.reduce((acc, i) => acc + i.cantidad, 0);

const mostrarCarrito = () => {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  // Cada "if" evita errores en páginas donde ese elemento no existe
  if (listaCarrito) {
    listaCarrito.innerHTML = ""; // limpia antes de dibujar

    if (carrito.length === 0) {
      listaCarrito.innerHTML = "<li>Tu carrito está vacío</li>";
    }

    carrito.forEach((item) => {
      const fila = document.createElement("li");
      fila.innerHTML = `
        <span>${item.nombre}</span>
        <span>${formatearPrecio(item.precio * item.cantidad)}</span>
        <div class="acciones-carrito">
          <button data-accion="restar" data-id="${item.id}">-</button>
          <span>${item.cantidad}</span>
          <button data-accion="sumar" data-id="${item.id}">+</button>
          <button data-accion="eliminar" data-id="${item.id}">x</button>
        </div>
      `;
      listaCarrito.appendChild(fila);
    });
  }

  if (totalCarrito) totalCarrito.textContent = formatearPrecio(calcularTotal());
  if (contadorCarrito) contadorCarrito.textContent = contarUnidades();
};


// ----- Ejercicio 4: sumar, restar y eliminar productos del carrito -----
// Los botones ya se dibujan en el Ejercicio 3 con data-accion y data-id.
// Delegación de eventos sobre la lista del carrito.

if (listaCarrito) {
  listaCarrito.addEventListener("click", (event) => {
    const accion = event.target.dataset.accion;
    if (!accion) return; // el click no fue en uno de nuestros botones

    const id = Number(event.target.dataset.id);
    const item = carrito.find((i) => i.id === id);
    const producto = productos.find((p) => p.id === id);
    if (!item) return;

    if (accion === "sumar" && item.cantidad < producto.stock) item.cantidad++;
    if (accion === "restar") item.cantidad--;

    // Si pidió eliminar, o la cantidad llegó a 0, sacamos el item.
    // filter devuelve un array nuevo SIN ese producto.
    if (accion === "eliminar" || item.cantidad <= 0) {
      carrito = carrito.filter((i) => i.id !== id);
    }

    mostrarCarrito();
  });
}


// ----- Ejercicio 5: vaciar el carrito -----
// Antes: descomentar el botón #vaciar-carrito dentro del <aside> en index.html

const botonVaciar = document.querySelector("#vaciar-carrito");

if (botonVaciar) {
  botonVaciar.addEventListener("click", () => {
    carrito = []; // volvemos al array vacío
    mostrarCarrito();
  });
}


// ----- Ejercicio 6: guardar el carrito con localStorage -----
// Sin esto, al recargar la página el carrito se pierde.
// localStorage solo guarda TEXTO, por eso usamos JSON.stringify / JSON.parse.
// Cambios a hacer ANTES de descomentar el bloque de abajo:
//   a) En el Ejercicio 1, cambiar   let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
//      por   let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
//      (si no hay nada guardado, getItem devuelve null y arrancamos con [])
//   b) En mostrarCarrito (Ejercicio 3), agregar como PRIMERA línea de la función:
//      localStorage.setItem("carrito", JSON.stringify(carrito));
//      (todas las acciones terminan en mostrarCarrito, así se guarda siempre)
// El bloque de abajo solo dibuja el carrito guardado al abrir la página:

mostrarCarrito();


// ----- Ejercicio 7: resumen en checkout.html y confirmar compra -----
// Antes: en checkout.html descomentar el <section> del resumen y el <script>
// Funciona porque el carrito se lee de localStorage (Ejercicio 6).

const resumen = document.querySelector("#resumen-compra");
const resumenTotal = document.querySelector("#resumen-total");
const formCheckout = document.querySelector("#form-checkout");

if (resumen) {
  if (carrito.length === 0) {
    resumen.innerHTML = "<li>Tu carrito está vacío</li>";
  } else {
    // map transforma cada item en un <li>; join une todo en un solo texto
    resumen.innerHTML = carrito
      .map(
        (i) =>
          `<li>${i.nombre} x ${i.cantidad} - ${formatearPrecio(i.precio * i.cantidad)}</li>`,
      )
      .join("");
  }
  resumenTotal.textContent = formatearPrecio(calcularTotal());
}

if (formCheckout) {
  formCheckout.addEventListener("submit", (event) => {
    event.preventDefault();
    carrito = []; // la compra se hizo: vaciamos el carrito
    mostrarCarrito(); // también actualiza localStorage
    resumen.innerHTML = "<li>¡Gracias por tu compra!</li>";
    resumenTotal.textContent = formatearPrecio(0);
    formCheckout.reset();
  });
}
