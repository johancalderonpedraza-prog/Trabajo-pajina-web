/* Voltio · lógica de la tienda */

const PRODUCTS = [
    // Carga
    { id: 1, c: "Carga", n: "Cargador GaN 65 W", p: 129900, o: 159900, r: 4.8, v: 312, e: "🔌", d: "2 USB-C + 1 USB-A. Carga laptop, tablet y celular al tiempo." },
    { id: 2, c: "Carga", n: "Cable USB-C trenzado 2 m", p: 34900, o: 0, r: 4.6, v: 540, e: "🪢", d: "Nailon trenzado, 100 W y datos a 480 Mbps." },
    { id: 3, c: "Carga", n: "Power bank 20.000 mAh", p: 159900, o: 199900, r: 4.7, v: 205, e: "🔋", d: "Carga rápida de 22,5 W con dos puertos de salida." },
    { id: 4, c: "Carga", n: "Cargador inalámbrico 15 W", p: 79900, o: 99900, r: 4.5, v: 231, e: "🧲", d: "Carga rápida compatible con MagSafe y Qi." },
    { id: 5, c: "Carga", n: "Cargador de carro dual", p: 49900, o: 0, r: 4.4, v: 156, e: "🚗", d: "Dos puertos USB-C con 45 W en total." },
    { id: 6, c: "Carga", n: "Base de carga 3 en 1", p: 189900, o: 239900, r: 4.6, v: 88, e: "⚡", d: "Celular, reloj y audífonos en una sola base plegable." },
    // Audio
    { id: 7, c: "Audio", n: "Audífonos Bluetooth con ANC", p: 249900, o: 329900, r: 4.7, v: 421, e: "🎧", d: "Cancelación activa de ruido y 30 horas de batería." },
    { id: 8, c: "Audio", n: "Parlante portátil IPX7", p: 139900, o: 0, r: 4.5, v: 188, e: "🔊", d: "Resistente al agua con 12 horas de reproducción." },
    { id: 9, c: "Audio", n: "Audífonos TWS con estuche", p: 119900, o: 149900, r: 4.4, v: 377, e: "🎵", d: "Bluetooth 5.3, baja latencia y 24 horas con el estuche." },
    { id: 10, c: "Audio", n: "Barra de sonido compacta", p: 269900, o: 0, r: 4.6, v: 74, e: "🔈", d: "Sonido envolvente 2.1 con entrada HDMI ARC." },
    { id: 11, c: "Audio", n: "Micrófono USB condensador", p: 179900, o: 219900, r: 4.7, v: 119, e: "🎙️", d: "Ideal para clases virtuales, podcast y streaming." },
    { id: 12, c: "Audio", n: "Audífonos deportivos", p: 89900, o: 0, r: 4.3, v: 203, e: "🏃", d: "Ganchos ajustables y resistencia al sudor IPX5." },
    // Escritorio
    { id: 13, c: "Escritorio", n: "Mouse inalámbrico ergonómico", p: 89900, o: 109900, r: 4.6, v: 267, e: "🖱️", d: "Clics silenciosos y conexión con hasta 3 dispositivos." },
    { id: 14, c: "Escritorio", n: "Teclado mecánico 75 %", p: 219900, o: 0, r: 4.9, v: 143, e: "⌨️", d: "Switches intercambiables, retroiluminado y conexión dual." },
    { id: 15, c: "Escritorio", n: "Hub USB-C 7 en 1", p: 119900, o: 149900, r: 4.4, v: 96, e: "🔀", d: "HDMI 4K, lector SD y tres puertos USB 3.0." },
    { id: 16, c: "Escritorio", n: "Soporte plegable para laptop", p: 74900, o: 0, r: 4.5, v: 174, e: "💻", d: "Aluminio, ajustable en altura y fácil de guardar." },
    { id: 17, c: "Escritorio", n: "Monitor portátil 15,6 pulgadas", p: 699900, o: 849900, r: 4.6, v: 62, e: "🖥️", d: "Full HD con un solo cable USB-C y funda incluida." },
    { id: 18, c: "Escritorio", n: "Webcam Full HD con micrófono", p: 109900, o: 0, r: 4.5, v: 258, e: "📹", d: "1080p a 30 fps con enfoque automático y tapa de privacidad." },
    { id: 19, c: "Escritorio", n: "Mousepad XXL", p: 44900, o: 59900, r: 4.7, v: 335, e: "🗒️", d: "90 x 40 cm con base antideslizante y bordes cosidos." },
    // Almacenamiento
    { id: 20, c: "Almacenamiento", n: "Memoria USB 128 GB", p: 49900, o: 59900, r: 4.3, v: 352, e: "💾", d: "USB 3.2 con cuerpo metálico y lectura de hasta 150 MB/s." },
    { id: 21, c: "Almacenamiento", n: "SSD externo 1 TB", p: 329900, o: 419900, r: 4.8, v: 129, e: "🗄️", d: "Hasta 1.000 MB/s, compacto y resistente a golpes." },
    { id: 22, c: "Almacenamiento", n: "Tarjeta microSD 256 GB", p: 69900, o: 0, r: 4.6, v: 421, e: "🗃️", d: "Clase 10 U3 con adaptador SD incluido." },
    { id: 23, c: "Almacenamiento", n: "Disco duro externo 2 TB", p: 289900, o: 339900, r: 4.5, v: 187, e: "📀", d: "USB 3.0 con software de respaldo automático." },
    { id: 24, c: "Almacenamiento", n: "Lector de tarjetas USB-C", p: 29900, o: 0, r: 4.4, v: 98, e: "📇", d: "Lee SD y microSD al mismo tiempo." },
    // Celular
    { id: 25, c: "Celular", n: "Funda antigolpes MagSafe", p: 39900, o: 0, r: 4.4, v: 410, e: "📱", d: "Protección contra caídas y compatible con MagSafe." },
    { id: 26, c: "Celular", n: "Vidrio templado 9H", p: 19900, o: 0, r: 4.5, v: 689, e: "🛡️", d: "Pack de 2 con kit de instalación sin burbujas." },
    { id: 27, c: "Celular", n: "Soporte magnético para carro", p: 34900, o: 44900, r: 4.5, v: 233, e: "🚘", d: "Fijación firme al tablero con imán de neodimio." },
    { id: 28, c: "Celular", n: "Aro de luz con trípode", p: 59900, o: 79900, r: 4.4, v: 301, e: "🔆", d: "Tres tonos de luz y soporte para celular incluido." },
    { id: 29, c: "Celular", n: "Gimbal estabilizador", p: 349900, o: 429900, r: 4.7, v: 54, e: "🎥", d: "Estabilización de 3 ejes con seguimiento de rostro." },
    { id: 30, c: "Celular", n: "Smartwatch deportivo", p: 199900, o: 259900, r: 4.3, v: 276, e: "⌚", d: "Pantalla AMOLED, GPS y 10 días de batería." },
    // Gaming
    { id: 31, c: "Gaming", n: "Control inalámbrico", p: 169900, o: 0, r: 4.7, v: 192, e: "🎮", d: "Compatible con PC, Android y consolas." },
    { id: 32, c: "Gaming", n: "Headset gamer 7.1", p: 189900, o: 239900, r: 4.5, v: 164, e: "👾", d: "Sonido envolvente virtual y micrófono desmontable." },
    { id: 33, c: "Gaming", n: "Teclado gamer RGB", p: 149900, o: 0, r: 4.4, v: 138, e: "🕹️", d: "Iluminación por tecla y descanso de muñecas." },
    { id: 34, c: "Gaming", n: "Mouse gamer 12.000 DPI", p: 99900, o: 129900, r: 4.6, v: 245, e: "🎯", d: "Sensor óptico preciso y 6 botones programables." },
    { id: 35, c: "Gaming", n: "Capturadora de video 4K", p: 299900, o: 0, r: 4.6, v: 47, e: "📼", d: "Graba y transmite a 4K con baja latencia." },
    { id: 36, c: "Gaming", n: "Base refrigerante para laptop", p: 79900, o: 99900, r: 4.4, v: 211, e: "❄️", d: "Cinco ventiladores silenciosos y puertos USB extra." },
    // Hogar inteligente
    { id: 37, c: "Hogar inteligente", n: "Bombillo inteligente WiFi", p: 29900, o: 0, r: 4.5, v: 502, e: "💡", d: "16 millones de colores y control por voz." },
    { id: 38, c: "Hogar inteligente", n: "Enchufe inteligente x2", p: 59900, o: 79900, r: 4.6, v: 318, e: "🔌", d: "Programa horarios y mide el consumo desde el celular." },
    { id: 39, c: "Hogar inteligente", n: "Cámara de seguridad WiFi", p: 129900, o: 169900, r: 4.5, v: 266, e: "📷", d: "1080p, visión nocturna y alertas de movimiento." },
    { id: 40, c: "Hogar inteligente", n: "Timbre con cámara", p: 189900, o: 0, r: 4.4, v: 91, e: "🔔", d: "Video en vivo y conversación bidireccional." },
    { id: 41, c: "Hogar inteligente", n: "Tira LED RGB 5 m", p: 49900, o: 64900, r: 4.5, v: 387, e: "🌈", d: "Control por app, música y mando a distancia." },
    // Redes
    { id: 42, c: "Redes", n: "Router WiFi 6 AX1800", p: 219900, o: 269900, r: 4.7, v: 173, e: "📡", d: "Doble banda, cobertura para 100 m² y 4 antenas." },
    { id: 43, c: "Redes", n: "Repetidor WiFi", p: 69900, o: 0, r: 4.2, v: 245, e: "📶", d: "Amplía la señal en toda la casa en minutos." },
    { id: 44, c: "Redes", n: "Adaptador USB WiFi 6", p: 39900, o: 0, r: 4.3, v: 132, e: "🛰️", d: "Doble banda con velocidades de hasta 1.300 Mbps." },
    { id: 45, c: "Redes", n: "Cable de red Cat6 10 m", p: 29900, o: 0, r: 4.6, v: 118, e: "🌐", d: "Conexión estable de hasta 1 Gbps con conectores blindados." }
];

const FREE_SHIPPING_FROM = 150000;
const SHIPPING_COST = 12000;

const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toLocaleString("es-CO");
const stars = (r, v) => `<span class="stars" aria-label="${r} de 5">${"★".repeat(Math.round(r))}${"☆".repeat(5 - Math.round(r))}<small>${r} (${v})</small></span>`;
const discount = (p) => (p.o ? Math.round((1 - p.p / p.o) * 100) : 0);
const byId = (id) => PRODUCTS.find((p) => p.id === Number(id));

const state = { cat: "Todas", q: "", sort: "", cart: {}, shown: 12, key: "" };

try { state.cart = JSON.parse(localStorage.getItem("voltio-cart") || "{}"); } catch (e) { state.cart = {}; }
const persist = () => { try { localStorage.setItem("voltio-cart", JSON.stringify(state.cart)); } catch (e) {} };


/* Catálogo */
function renderCats() {
    const cats = ["Todas", "Ofertas", ...new Set(PRODUCTS.map((p) => p.c))];
    $("#cats").innerHTML = cats
        .map((c) => `<button data-cat="${c}" ${c === state.cat ? 'aria-current="true"' : ""}>${c}</button>`)
        .join("");
}

function filtered() {
    let list = PRODUCTS.filter((p) => {
        const inCat = state.cat === "Todas" || (state.cat === "Ofertas" ? p.o : p.c === state.cat);
        return inCat && (p.n + " " + p.d + " " + p.c).toLowerCase().includes(state.q);
    });
    const sorts = {
        asc: (a, b) => a.p - b.p,
        desc: (a, b) => b.p - a.p,
        rating: (a, b) => b.r - a.r,
        disc: (a, b) => discount(b) - discount(a)
    };
    if (sorts[state.sort]) list.sort(sorts[state.sort]);
    return list;
}

function renderGrid() {
    const key = state.cat + "|" + state.q + "|" + state.sort;
    if (key !== state.key) { state.key = key;
        state.shown = 12; }
    const list = filtered();
    const shown = list.slice(0, state.shown);
    $("#title").textContent = state.cat === "Todas" ? "Todos los productos" : state.cat;
    $("#results").textContent = `${list.length} resultado${list.length === 1 ? "" : "s"}`;
    $("#grid").innerHTML = list.length ?
        shown.map((p, i) => `
      <article class="card reveal" style="--i:${i % 8}" data-open="${p.id}">
        ${p.o ? `<span class="badge">-${discount(p)}%</span>` : ""}
        <div class="card__img">${p.img ? `<img src="${p.img}" alt="${p.n}">` : `<span class="emoji">${p.e}</span>`}</div>
        <div class="card__body">
          <span class="card__cat">${p.c}</span>
          <h3 class="card__name">${p.n}</h3>
          ${stars(p.r, p.v)}
          ${p.o ? `<span class="card__old">${money(p.o)}</span>` : ""}
          <span class="card__price">${money(p.p)}</span>
          <span class="card__cuotas">12 cuotas de ${money(Math.round(p.p / 12))}</span>
          ${p.p >= FREE_SHIPPING_FROM ? '<span class="card__ship">Envío gratis</span>' : ""}
          <button class="btn btn--dark" data-add="${p.id}">Agregar al carrito</button>
        </div>
      </article>`).join("")
    : '<p class="empty">No encontramos productos con esa búsqueda. Prueba con otras palabras o cambia de categoría.</p>';
  $("#more").classList.toggle("hidden", list.length <= state.shown);
  observeCards();
}

/* Efectos */
const observer = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); observer.unobserve(en.target); }
      });
    }, { threshold: 0.12 })
  : null;

function observeCards() {
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => (observer ? observer.observe(el) : el.classList.add("in")));
}

window.addEventListener("scroll", () => $(".header").classList.toggle("scrolled", window.scrollY > 10), { passive: true });


/* Detalle */
function openDetail(id) {
  const p = byId(id);
  $("#detail").innerHTML = `
    <div class="detail">
      <div class="detail__img">${p.img ? `<img src="${p.img}" alt="${p.n}">` : `<span class="emoji">${p.e}</span>`}</div>
      <div class="detail__info">
        <button class="icon-btn" data-close aria-label="Cerrar">×</button>
        <span class="muted">${p.c}</span>
        <h3>${p.n}</h3>
        ${stars(p.r, p.v)}
        ${p.o ? `<span class="card__old">${money(p.o)} · <b>-${discount(p)}%</b></span>` : ""}
        <span class="detail__price">${money(p.p)}</span>
        <span class="card__cuotas">12 cuotas de ${money(Math.round(p.p / 12))} sin interés</span>
        <p>${p.d}</p>
        ${p.p >= FREE_SHIPPING_FROM ? '<span class="card__ship">Envío gratis a todo el país</span>' : ""}
        <div class="detail__qty">
          <select id="detailQty" aria-label="Cantidad">${[1, 2, 3, 4, 5].map((n) => `<option>${n}</option>`).join("")}</select>
          <button class="btn btn--dark" style="flex:1" data-add-detail="${p.id}">Agregar al carrito</button>
        </div>
      </div>
    </div>`;
  $("#detail").showModal();
}


/* Carrito */
function addToCart(id, qty = 1) {
  state.cart[id] = (state.cart[id] || 0) + qty;
  renderCart();
  toast(`Agregado: ${byId(id).n}`);
}

function totals() {
  const subtotal = Object.entries(state.cart).reduce((s, [id, q]) => s + byId(id).p * q, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  return { subtotal, shipping, total: subtotal + shipping };
}

function renderCart() {
  const ids = Object.keys(state.cart).filter((id) => state.cart[id] > 0);
  $("#items").innerHTML = ids.length
    ? ids.map((id) => {
        const p = byId(id), q = state.cart[id];
        return `
        <div class="line">
          <div class="line__img"><span class="emoji">${p.e}</span></div>
          <span class="line__name">${p.n}</span>
          <span class="line__price">${money(p.p * q)}</span>
          <div class="line__ctrl">
            <button data-dec="${id}" aria-label="Quitar uno">−</button>
            <span>${q}</span>
            <button data-inc="${id}" aria-label="Agregar uno">+</button>
            <button class="rm" data-rm="${id}">Eliminar</button>
          </div>
        </div>`;
      }).join("")
    : '<p class="empty">Tu carrito está vacío.</p>';

  const t = totals();
  $("#subtotal").textContent = money(t.subtotal);
  $("#shipping").textContent = t.shipping ? money(t.shipping) : "Gratis";
  $("#total").textContent = money(t.total);
  $("#formTotal").textContent = money(t.total);
  const n = ids.reduce((s, id) => s + state.cart[id], 0);
  const badge = $("#count");
  if (n > Number(badge.textContent)) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
  badge.textContent = n;
  $("#checkout").disabled = !ids.length;
  persist();
}

function showView(v) {
  $("#viewCart").classList.toggle("hidden", v !== "cart");
  $("#viewForm").classList.toggle("hidden", v !== "form");
  $("#viewDone").classList.toggle("hidden", v !== "done");
  $("#cartTitle").textContent = { cart: "Tu carrito", form: "Datos de envío", done: "Compra exitosa" }[v];
}

function toggleCart(open) {
  $("#cart").classList.toggle("open", open);
  $("#scrim").classList.toggle("open", open);
  if (open) showView("cart");
}

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}


/* Eventos */
$("#cats").addEventListener("click", (e) => {
  const c = e.target.dataset.cat;
  if (!c) return;
  state.cat = c;
  renderCats();
  renderGrid();
});

$("#searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.q = $("#q").value.trim().toLowerCase();
  renderGrid();
  $("#catalog").scrollIntoView({ behavior: "smooth" });
});
$("#q").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); renderGrid(); });
$("#more").addEventListener("click", () => { state.shown += 12; renderGrid(); });
$("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });

$("#heroCta").addEventListener("click", () => {
  state.cat = "Ofertas";
  renderCats();
  renderGrid();
  $("#catalog").scrollIntoView({ behavior: "smooth" });
});

$("#grid").addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) return addToCart(add.dataset.add);
  const card = e.target.closest("[data-open]");
  if (card) openDetail(card.dataset.open);
});

$("#detail").addEventListener("click", (e) => {
  if (e.target === e.currentTarget || e.target.closest("[data-close]")) return e.currentTarget.close();
  const add = e.target.closest("[data-add-detail]");
  if (add) {
    addToCart(add.dataset.addDetail, Number($("#detailQty").value));
    $("#detail").close();
  }
});

$("#items").addEventListener("click", (e) => {
  const d = e.target.dataset;
  if (d.inc) state.cart[d.inc]++;
  if (d.dec) state.cart[d.dec] = Math.max(0, state.cart[d.dec] - 1);
  if (d.rm) delete state.cart[d.rm];
  renderCart();
});

$("#openCart").addEventListener("click", () => toggleCart(true));
$("#closeCart").addEventListener("click", () => toggleCart(false));
$("#scrim").addEventListener("click", () => toggleCart(false));
$("#checkout").addEventListener("click", () => showView("form"));
$("#back").addEventListener("click", () => showView("cart"));
$("#newOrder").addEventListener("click", () => toggleCart(false));

$("#orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const ref = "VLT-" + Math.floor(100000 + Math.random() * 900000);
  $("#doneMsg").textContent = `Gracias, ${f.get("nombre").split(" ")[0]}. Tu pedido ${ref} por ${money(totals().total)} fue registrado. Enviaremos la confirmación a ${f.get("correo")}.`;
  state.cart = {};
  renderCart();
  e.target.reset();
  showView("done");
});

document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleCart(false); });

renderCats();
renderGrid();
renderCart();