// Change toutes les photos du site ici.
const SITE_IMAGES = {
  brie:
    "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=900&q=80",
  roquefort:
    "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=80",
  comte:
    "https://images.unsplash.com/photo-1625943555419-56a2cb596640?auto=format&fit=crop&w=900&q=80",
  mozzarella:
    "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=900&q=80",
  chevre:
    "https://images.unsplash.com/photo-1552767059-ce182ead6c1b?auto=format&fit=crop&w=900&q=80",
  tomme:
    "https://images.unsplash.com/photo-1634141510639-d691d86f47be?auto=format&fit=crop&w=900&q=80",
  gouda:
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
  raclette:
    "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=900&q=80",
  allImgFiles: [
    "IMG/TH1.jpeg",
    "IMG/TH2.jpeg",
    "IMG/TH3.webp",
    "IMG/TH4-removebg-preview.png",
    "IMG/TH5.webp",
    "IMG/TH6.webp",
    "IMG/TH7-removebg-preview.png",
    "IMG/TH7-removebg-preview.webp",
    "IMG/TH8-removebg-preview.png",
    "IMG/TH8-removebg-preview.webp",
    "IMG/TH9-removebg-preview.png",
    "IMG/TH9-removebg-preview.webp",
    "IMG/TH10-removebg-preview.png",
    "IMG/TH10-removebg-preview.webp",
    "IMG/TH11-removebg-preview.png",
    "IMG/TH11-removebg-preview.webp",
    "IMG/TH12-removebg-preview-removebg-preview.png",
    "IMG/TH12-removebg-preview-removebg-preview.webp",
    "IMG/TH13-removebg-preview (1).png",
    "IMG/TH14-removebg-preview.png",
    "IMG/TH15-removebg-preview.png",
    "IMG/TH16-removebg-preview.png",
    "IMG/TH17-removebg-preview.png",
    "IMG/TH18-removebg-preview.png"
  ],
};

const IMAGE_THEMES = Array.from({ length: 18 }, (_, i) => {
  const num = i + 1;
  const themeImages = SITE_IMAGES.allImgFiles.filter(
    (file) => file.startsWith(`IMG/TH${num}.`) || file.startsWith(`IMG/TH${num}-`) || file.startsWith(`IMG/TH${num} `)
  );
  return {
    id: `TH${num}`,
    nom: `TH${num}`,
    images: themeImages,
    prix: 19.9,
  };
});

const products = [
  {
    id: 1,
    nom: "T-Shirt TH1",
    prix: 19.9,
    image: "IMG/TH1.jpeg",
    description: "Modèle exclusif TH1, qualité supérieure.",
    type: "actif",
  },
  {
    id: 2,
    nom: "T-Shirt TH2",
    prix: 19.9,
    image: "IMG/TH2.jpeg",
    description: "Modèle exclusif TH2 avec design unique.",
    type: "actif",
  },
  {
    id: 3,
    nom: "T-Shirt TH3",
    prix: 19.9,
    image: "IMG/TH3.webp",
    description: "Le modèle TH3 très demandé cette saison.",
    type: "actif",
  },
  {
    id: 4,
    nom: "T-Shirt TH4",
    prix: 19.9,
    image: "IMG/TH4-removebg-preview.png",
    description: "Nouveau modèle TH4, en stock.",
    type: "actif",
  },
  {
    id: 5,
    nom: "T-Shirt TH6",
    prix: 19.9,
    image: "IMG/TH6.webp",
    description: "Nouvel arrivage : T-Shirt TH6 au design moderne.",
    type: "new",
  },
  {
    id: 6,
    nom: "T-Shirt TH7",
    prix: 19.9,
    image: "IMG/TH7-removebg-preview.png",
    description: "Nouvel arrivage : T-Shirt TH7, exclusivité de la saison.",
    type: "new",
  },
  {
    id: 7,
    nom: "T-Shirt TH8",
    prix: 19.9,
    image: "IMG/TH8-removebg-preview.png",
    description: "Nouvel arrivage : T-Shirt TH8 haut de gamme.",
    type: "new",
  },
  {
    id: 8,
    nom: "T-Shirt TH9",
    prix: 19.9,
    image: "IMG/TH9-removebg-preview.png",
    description: "Nouvel arrivage : T-Shirt TH9, parfait pour l'été.",
    type: "new",
  },
];

const cart = JSON.parse(localStorage.getItem("chese-cart") || "[]");

const euro = (n) => `${n.toFixed(2).replace(".", ",")} €`;

function createCard(product, options = {}) {
  const galleryImages = options.galleryImages || [];
  const imageBlock =
    galleryImages.length > 0
      ? `<div class="catalogue-gallery-wrap">
          <button class="gallery-nav" data-gallery-prev="${product.id}">‹</button>
          <div class="catalogue-gallery" id="gallery-${product.id}">
            ${galleryImages
            .map(
              (img, idx) =>
                `<img src="${img}" alt="${product.nom} ${idx + 1}" onerror="this.src='${product.image}'" />`
            )
            .join("")}
          </div>
          <button class="gallery-nav" data-gallery-next="${product.id}">›</button>
        </div>`
      : `<img src="${product.image}" alt="${product.nom}" />`;

  return `
    <article class="product-card">
      ${imageBlock}
      <div class="product-content">
        <h3>${product.nom}</h3>
        <p class="price">${euro(product.prix)}</p>
        <div class="card-actions">
          <button class="add-btn" data-add="${product.id}">Ajouter</button>
          <a class="more-btn" href="#produit-${product.id}">Voir plus</a>
        </div>
      </div>
    </article>
  `;
}

function createThemeCard(theme) {
  let imagesHtml = '';
  if (theme.images.length === 0) {
    imagesHtml = `<img src="https://via.placeholder.com/300x300?text=Bientot+disponible" alt="${theme.nom}" />`;
  } else {
    imagesHtml = `<img src="${theme.images[0]}" alt="${theme.nom}" onerror="this.src='${products[0].image}'" />`;
  }

  return `
    <article class="product-card">
      ${imagesHtml}
      <div class="product-content">
        <h3>${theme.nom}</h3>
        <p class="price">${euro(theme.prix)}</p>
        <div class="card-actions">
          <button class="add-btn" data-add="${theme.id}">Ajouter</button>
          <a class="more-btn" href="#theme-${theme.id}">Voir plus</a>
        </div>
      </div>
    </article>
  `;
}

function renderHomeAndCatalogue() {
  const activeContainer = document.getElementById("activeProducts");
  const newContainer = document.getElementById("newArrivals");
  const catalogueGrid = document.getElementById("catalogueGrid");

  if (activeContainer) {
    const active = products.filter((p) => p.type === "actif").slice(0, 4);
    activeContainer.innerHTML = active.map(createCard).join("");
  }

  if (newContainer) {
    const arrivals = products.filter((p) => p.type === "new").slice(0, 4);
    newContainer.innerHTML = arrivals.map(createCard).join("");
  }

  if (catalogueGrid) {
    catalogueGrid.innerHTML = IMAGE_THEMES.map(createThemeCard).join("");
  }
}

function persistCart() {
  localStorage.setItem("chese-cart", JSON.stringify(cart));
}

function updateCartCounter() {
  const counter = document.getElementById("cartCount");
  if (counter) {
    const totalQty = cart.reduce((s, item) => s + item.qty, 0);
    counter.textContent = String(totalQty);
  }
}

function renderCartPanel() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  if (!cartItems || !cartTotal) return;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Votre panier est vide.</p>";
    cartTotal.textContent = "Total: 0,00 €";
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
          <span>${item.nom} x ${item.qty}</span>
          <div class="cart-item-actions">
            <strong>${euro(item.prix * item.qty)}</strong>
            <button class="remove-btn" data-remove="${item.id}">Supprimer</button>
          </div>
        </div>
      `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.prix * item.qty, 0);
  cartTotal.textContent = `Total: ${euro(total)}`;
}

function addToCart(productId) {
  let product = products.find((p) => p.id === Number(productId));
  if (!product) {
    product = IMAGE_THEMES.find((t) => t.id === productId);
  }
  if (!product) return;

  const existing = cart.find((item) => String(item.id) === String(product.id));
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, nom: product.nom, prix: product.prix, qty: 1 });

  persistCart();
  updateCartCounter();
  renderCartPanel();
}

function removeFromCart(productId) {
  const itemIndex = cart.findIndex((item) => String(item.id) === String(productId));
  if (itemIndex === -1) return;

  cart.splice(itemIndex, 1);
  persistCart();
  updateCartCounter();
  renderCartPanel();
}

function setupEvents() {
  document.body.addEventListener("click", (e) => {
    const addId = e.target.getAttribute("data-add");
    const removeId = e.target.getAttribute("data-remove");
    if (addId) {
      addToCart(addId);
    }
    if (removeId) {
      removeFromCart(removeId);
    }
    const prevId = e.target.getAttribute("data-gallery-prev");
    const nextId = e.target.getAttribute("data-gallery-next");
    if (prevId || nextId) {
      const id = prevId || nextId;
      const gallery = document.getElementById(`gallery-${id}`);
      if (!gallery) return;
      const amount = prevId ? -140 : 140;
      gallery.scrollBy({ left: amount, behavior: "smooth" });
    }
  });

  const cartBtn = document.getElementById("cartBtn");
  const closeCart = document.getElementById("closeCart");
  const cartPanel = document.getElementById("cartPanel");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (cartBtn && cartPanel) {
    cartBtn.addEventListener("click", () => cartPanel.classList.add("open"));
  }
  if (closeCart && cartPanel) {
    closeCart.addEventListener("click", () => cartPanel.classList.remove("open"));
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
      );
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");
      });
    });
  }

  document.querySelectorAll(".scroll-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const direction = btn.getAttribute("data-dir");
      const target = document.getElementById(targetId);
      if (!target) return;
      const amount = direction === "left" ? -280 : 280;
      target.scrollBy({ left: amount, behavior: "smooth" });
    });
  });

  const reviewForm = document.getElementById("reviewForm");
  const reviewMessage = document.getElementById("reviewMessage");
  if (reviewForm && reviewMessage) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      reviewMessage.textContent =
        "Merci pour votre avis. Votre retour nous aide a améliorer notre service.";
      reviewForm.reset();
    });
  }

  const checkoutForm = document.getElementById("checkoutForm");
  const checkoutMessage = document.getElementById("checkoutMessage");
  if (checkoutForm && checkoutMessage) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!cart.length) {
        checkoutMessage.textContent = "Votre panier est vide.";
        return;
      }
      checkoutMessage.textContent =
        "Commande envoyée avec succes. Nous vous contacterons rapidement.";
      cart.splice(0, cart.length);
      persistCart();
      updateCartCounter();
      renderCartPanel();
      checkoutForm.reset();
    });
  }
}

function renderProductPage() {
  const detailContainer = document.getElementById("productDetail");
  if (!detailContainer) return;

  const hash = window.location.hash || "#home";
  const themeMatch = hash.match(/^#theme-(.+)$/);
  if (themeMatch) {
    const themeId = themeMatch[1];
    const theme = IMAGE_THEMES.find((item) => item.id === themeId);
    if (!theme) {
      detailContainer.innerHTML = "<p>Thème introuvable.</p>";
      return;
    }

    detailContainer.innerHTML = `
      <div class="product-info">
        <h1>${theme.nom}</h1>
        <p>${theme.images.length} photos dans ce thème.</p>
        <a class="back-btn" href="#catalogue">Retour au catalogue</a>
      </div>
      <div class="theme-images">
        ${theme.images
          .map(
            (img, idx) =>
              `<img src="${img}" alt="${theme.nom} ${idx + 1}" onerror="this.src='${products[0].image}'" />`
          )
          .join("")}
      </div>
    `;
    return;
  }

  const match = hash.match(/^#produit-(\d+)$/);
  if (!match) {
    detailContainer.innerHTML = "";
    return;
  }

  const id = match[1];
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    detailContainer.innerHTML = "<p>Produit introuvable.</p>";
    return;
  }

  detailContainer.innerHTML = `
    <img src="${product.image}" alt="${product.nom}" />
    <div class="product-info">
      <h1>${product.nom}</h1>
      <p class="price">${euro(product.prix)}</p>
      <p>${product.description}</p>
      <p>
        Qualité artisanale, stockage contrôlé et livraison rapide pour garder
        toute la fraîcheur.
      </p>
      <div class="product-detail-actions">
        <button class="add-btn" data-add="${product.id}">Ajouter au panier</button>
        <a class="back-btn" href="#catalogue">Retour au catalogue</a>
      </div>
    </div>
  `;
}

function updatePages() {
  const hash = window.location.hash || "#home";
  const pageMap = {
    "#home": "page-home",
    "#catalogue": "page-catalogue",
    "#contact": "page-contact",
  };

  let activePageId = pageMap[hash];
  if (!activePageId && (hash.startsWith("#produit-") || hash.startsWith("#theme-"))) {
    activePageId = "page-produit";
  }
  if (!activePageId) {
    activePageId = "page-home";
    window.location.hash = "#home";
  }

  document.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle("active", page.id === activePageId);
  });

  renderProductPage();

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    mainNav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  }
}

// -----------------------------------------------------------------
// ANIMATIONS AU DEFILEMENT (SCROLL REVEAL)
// -----------------------------------------------------------------
function initScrollAnimations() {
  // Add the reveal class to sections we want to animate
  const elementsToReveal = document.querySelectorAll(
    ".hero-content, .carousel-section, .review-section, .catalogue-section, .contact-section"
  );
  
  elementsToReveal.forEach((el) => {
    el.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // Optional: stop observing once it has animated
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elementsToReveal.forEach((el) => observer.observe(el));
}

// Initialize animations once the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  initScrollAnimations();
});

renderHomeAndCatalogue();
setupEvents();
updateCartCounter();
renderCartPanel();
updatePages();
window.addEventListener("hashchange", updatePages);
