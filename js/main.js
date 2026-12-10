// Product grid, 3D card tilt, and scroll reveals.
const STORE_BASE = "https://pawneststore.net/products/";

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid || typeof PRODUCTS === "undefined") return;

  grid.innerHTML = PRODUCTS.map(
    (p) => `
      <a class="card" href="${STORE_BASE}${p.handle}" target="_blank" rel="noopener" data-tilt>
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <div class="card-body">
          <h3>${p.title}</h3>
          <span class="price">$${p.price}</span>
        </div>
      </a>`
  ).join("");
}

// Tilt cards toward the cursor (disabled on touch devices)
function enableTilt() {
  if (!window.matchMedia("(hover: hover)").matches) return;
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `rotateX(${-y * 12}deg) rotateY(${x * 12}deg) translateY(-6px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function setupScroll() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from("[data-feature]", {
    y: 80,
    rotateX: -25,
    opacity: 0,
    stagger: 0.2,
    duration: 0.9,
    ease: "back.out(1.4)",
    scrollTrigger: { trigger: "#features", start: "top 80%" }
  });

  gsap.from(".section-title, .section-sub", {
    y: 40,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    scrollTrigger: { trigger: "#shop", start: "top 75%" }
  });

  ScrollTrigger.batch(".card", {
    onEnter: (els) =>
      gsap.from(els, { y: 60, opacity: 0, scale: 0.9, stagger: 0.1, duration: 0.7, ease: "back.out(1.5)" }),
    start: "top 90%",
    once: true
  });
}

renderProducts();
enableTilt();
setupScroll();
