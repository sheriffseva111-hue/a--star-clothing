// ============================================================
// STORE CONFIG — edit these to make it yours
// ============================================================
const CONFIG = {
  whatsappNumber: "919865149810" , // <-- REPLACE with your WhatsApp number, country code + number, no + or spaces
  currency: "₹",
};

// ============================================================
// PRODUCT CATALOG — add / edit / remove products here
// art: any inline SVG string used as the product image placeholder
// ============================================================
const CATEGORIES = ["ALL", "TRACK PANTS", "TEES", "HEADWEAR"];

const PRODUCTS = [
  {
    id: "atlantis-track-pant",
    name: "Atlantis Track Pant",
    category: "TRACK PANTS",
    price: 2499,
    sizes: ["S", "M", "L", "XL"],
    desc: "Acid-washed relaxed fit track pant with tonal embroidery down the left leg. Heavyweight cotton fleece, elastic waist with drawcord.",
    accent: "#C6A15B",
    icon: "pant",
    image: "images/atlantis-track-pant.jpg"   // <-- your photo filename, leave "" if none yet
  },
  {
    id: "voidline-track-pant",
    name: "Voidline Track Pant",
    category: "TRACK PANTS",
    price: 2199,
    sizes: ["S", "M", "L", "XL"],
    desc: "Straight fit, garment-dyed black with a single reflective stripe. Zippered ankle cuffs.",
    accent: "#8A8A93",
    icon: "pant",
    image: "images/voidline-track-pant.jpg"
  },
  {
    id: "obsidian-tee",
    name: "Obsidian Oversized Tee",
    category: "TEES",
    price: 1299,
    sizes: ["S", "M", "L", "XL", "XXL"],
    desc: "240gsm heavyweight cotton, boxy oversized cut, drop shoulder. Puff print front graphic.",
    accent: "#C6A15B",
    icon: "tee",
    image: "images/obsidian-tee.jpg"
  },
  {
    id: "ferrari-tee",
    name: "Pit Crew Tee",
    category: "TEES",
    price: 1399,
    sizes: ["S", "M", "L", "XL"],
    desc: "Motorsport-inspired sponsor graphic tee. Regular fit, ribbed collar.",
    accent: "#B23A2E",
    icon: "tee",
    image: "images/ferrari-tee.jpg"
  },
  {
    id: "trident-cap",
    name: "Trident Cap",
    category: "HEADWEAR",
    price: 899,
    sizes: ["ONE SIZE"],
    desc: "Structured 6-panel cap with embroidered trident emblem. Adjustable strap back.",
    accent: "#C6A15B",
    icon: "cap",
    image: "images/trident-cap.jpg"
  },
  {
    id: "pitlane-cap",
    name: "Pitlane Cap",
    category: "HEADWEAR",
    price: 799,
    sizes: ["ONE SIZE"],
    desc: "Curved brim racing cap with sponsor-style patchwork. Unstructured crown.",
    accent: "#B23A2E",
    icon: "cap",
    image: "images/pitlane-cap.jpg"
  }
];

// simple inline line-art icons per product type, drawn on a gradient tile in app.js
const ICONS = {
  pant: `<svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M65 20 H135 L140 90 L155 220 H120 L102 120 L84 220 H49 L64 90 Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
    <path d="M65 20 H135" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
    <path d="M65 55 H135" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 5" opacity="0.6"/>
  </svg>`,
  tee: `<svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M70 30 L40 55 L55 85 L75 72 V210 H125 V72 L145 85 L160 55 L130 30 Q100 45 70 30 Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
    <path d="M85 30 Q100 42 115 30" stroke="currentColor" stroke-width="2.5"/>
  </svg>`,
  cap: `<svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M45 130 Q100 75 155 130" stroke="currentColor" stroke-width="3"/>
    <path d="M45 130 Q100 110 155 130 Q150 165 100 168 Q50 165 45 130 Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
    <path d="M155 130 Q185 132 190 145 Q170 150 152 140 Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="100" cy="118" r="3" fill="currentColor"/>
  </svg>`
};
