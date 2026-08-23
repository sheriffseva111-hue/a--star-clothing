// ============================================================
// STATE
// ============================================================
let activeCategory = "ALL";
let currentProduct = null;
let currentSize = null;
let currentQty = 1;

// ============================================================
// RENDER: CATEGORY CHIPS
// ============================================================
function renderCategories(){
  const row = document.getElementById("cat-row");
  row.innerHTML = CATEGORIES.map(c => `
    <button class="cat-chip ${c === activeCategory ? "active" : ""}" onclick="setCategory('${c}')">${c}</button>
  `).join("");
}

function setCategory(c){
  activeCategory = c;
  renderCategories();
  renderGrid();
}

// ============================================================
// RENDER: PRODUCT GRID
// ============================================================
function renderGrid(){
  const grid = document.getElementById("product-grid");
  const items = activeCategory === "ALL" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);

  grid.innerHTML = items.map(p => `
    <button class="card" onclick="openProduct('${p.id}')">
      <div class="card__art" style="background:radial-gradient(circle at 30% 20%, ${p.accent}22, transparent 60%), var(--panel-2); color:${p.accent}">
        ${p.image ? `<img src="${p.image}" alt="${p.name}" class="card__img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">` : ""}
        <div class="card__icon" ${p.image ? 'style="display:none"' : ""}>${ICONS[p.icon]}</div>
      </div>
      <div class="card__body">
        <p class="card__cat">${p.category}</p>
        <p class="card__name">${p.name}</p>
        <p class="card__price">${CONFIG.currency}${p.price.toLocaleString("en-IN")}</p>
      </div>
    </button>
  `).join("");
}

// ============================================================
// PRODUCT DETAIL VIEW
// ============================================================
function openProduct(id){
  currentProduct = PRODUCTS.find(p => p.id === id);
  currentSize = currentProduct.sizes[0];
  currentQty = 1;

  const artBox = document.getElementById("pd-art");
  if(currentProduct.image){
    artBox.innerHTML = `<img src="${currentProduct.image}" alt="${currentProduct.name}" class="pd__img" onerror="this.parentElement.innerHTML='${ICONS[currentProduct.icon].replace(/'/g, "\\'")}'; this.parentElement.style.color='${currentProduct.accent}';">`;
  } else {
    artBox.innerHTML = ICONS[currentProduct.icon];
  }
  document.getElementById("pd-art").style.color = currentProduct.accent;
  document.getElementById("pd-cat").textContent = currentProduct.category;
  document.getElementById("pd-name").textContent = currentProduct.name;
  document.getElementById("pd-price").textContent = `${CONFIG.currency}${currentProduct.price.toLocaleString("en-IN")}`;
  document.getElementById("pd-desc").textContent = currentProduct.desc;
  document.getElementById("pd-qty").textContent = currentQty;

  document.getElementById("pd-sizes").innerHTML = currentProduct.sizes.map(s => `
    <button class="size-chip ${s === currentSize ? "active" : ""}" onclick="setSize('${s}', this)">${s}</button>
  `).join("");

  document.getElementById("view-home").classList.add("view--hidden");
  document.getElementById("view-product").classList.remove("view--hidden");
  window.scrollTo(0,0);
}

function setSize(s, el){
  currentSize = s;
  document.querySelectorAll("#pd-sizes .size-chip").forEach(c => c.classList.remove("active"));
  el.classList.add("active");
}

function changeQty(delta){
  currentQty = Math.max(1, currentQty + delta);
  document.getElementById("pd-qty").textContent = currentQty;
}

function goHome(){
  document.getElementById("view-product").classList.add("view--hidden");
  document.getElementById("view-home").classList.remove("view--hidden");
  window.scrollTo(0,0);
}

function scrollToGrid(){
  document.getElementById("grid-section").scrollIntoView({behavior:"smooth"});
}

// ============================================================
// ORDER SLIP DRAWER
// ============================================================
function openSlip(){
  document.getElementById("slip-item").innerHTML =
    `${currentProduct.name}<br>Size: ${currentSize}  ·  Qty: ${currentQty}<br>${CONFIG.currency}${(currentProduct.price * currentQty).toLocaleString("en-IN")}`;
  document.getElementById("slip-err").textContent = "";
  document.getElementById("slip-overlay").classList.add("open");
}

function closeSlip(){
  document.getElementById("slip-overlay").classList.remove("open");
}

function closeSlipOutside(e){
  if(e.target.id === "slip-overlay") closeSlip();
}

function sendToWhatsapp(){
  const name = document.getElementById("f-name").value.trim();
  const phone = document.getElementById("f-phone").value.trim();
  const address = document.getElementById("f-address").value.trim();
  const errEl = document.getElementById("slip-err");

  if(!name || !phone || !address){
    errEl.textContent = "Fill your name, phone and address to continue.";
    return;
  }
  if(!/^[0-9+\s]{7,15}$/.test(phone)){
    errEl.textContent = "Enter a valid phone number.";
    return;
  }
  errEl.textContent = "";

  const total = currentProduct.price * currentQty;
  const message =
`Hi! I'd like to order:

*${currentProduct.name}*
Size: ${currentSize}
Quantity: ${currentQty}
Price: ${CONFIG.currency}${total.toLocaleString("en-IN")}

*My details*
Name: ${name}
Phone: ${phone}
Address: ${address}`;

  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
  closeSlip();
}

// ============================================================
// INIT
// ============================================================
renderCategories();
renderGrid();