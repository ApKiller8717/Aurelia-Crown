const MENU_ITEMS = [
  {
    name: "Saffron & Black Truffle Risotto",
    category: "starters",
    price: "$38",
    tag: "Chef's Signature",
    image: "assets/images/dish-saffron.jpg",
    description: "Aged Acquerello rice, Pampore saffron, Périgord truffle, and 24k gold leaf."
  },
  {
    name: "Burrata & Heirloom Fig Tartine",
    category: "starters",
    price: "$28",
    tag: "Vegetarian",
    image: "assets/images/dish-burrata.jpg",
    description: "Creamy Pugliese burrata, roasted figs, wildflower honey, and toasted brioche."
  },
  {
    name: "Royal Galouti Croquette",
    category: "starters",
    price: "$32",
    tag: "Heritage",
    image: "assets/images/dish-galouti.jpg",
    description: "Melt-in-mouth spiced medallions, saffron aioli, and pickled pearl shallots."
  },
  {
    name: "Crown Lamb Medallions",
    category: "mains",
    price: "$64",
    tag: "Royal Main",
    image: "assets/images/dish-lamb.jpg",
    description: "Herb-crusted tenderloin, ruby pomegranate glaze, charred baby carrots, saffron jus."
  },
  {
    name: "Butter-Poached Lobster Thermidor",
    category: "mains",
    price: "$72",
    tag: "Coastal Royal",
    image: "assets/images/dish-lobster.jpg",
    description: "Maine lobster, cognac-mustard velouté, gruyère gratin, and lemon-herb oil."
  },
  {
    name: "Truffle & Wild Mushroom Dum Biryani",
    category: "mains",
    price: "$46",
    tag: "Vegetarian",
    image: "assets/images/dish-biryani.jpg",
    description: "Slow-sealed aged basmati, morels, caramelized shallots, and rosewater mist."
  },
  {
    name: "Rose & Pistachio Mille-Feuille",
    category: "desserts",
    price: "$26",
    tag: "Patisserie",
    image: "assets/images/dish-dessert.jpg",
    description: "Caramelized puff pastry, Damascus rose mascarpone, Iranian pistachio, gold leaf."
  },
  {
    name: "Saffron Crème Brûlée",
    category: "desserts",
    price: "$22",
    tag: "Classic",
    image: "assets/images/dish-dessert.jpg",
    description: "Madagascar vanilla bean custard infused with cardamom and caramelized sugar."
  },
  {
    name: "Imperial Rose & Lychee Fizz",
    category: "elixirs",
    price: "$18",
    tag: "Botanical",
    image: "assets/images/elixir-rose.jpg",
    description: "Cold-pressed lychee, Damascus rosewater, sparkling spring water, edible petals."
  },
  {
    name: "Golden Turmeric & Ginger Tonic",
    category: "elixirs",
    price: "$16",
    tag: "Wellness",
    image: "assets/images/elixir-turmeric.jpg",
    description: "Fresh pressed ginger, heirloom turmeric, yuzu zest, and raw acacia honey."
  }
];

const menuGrid = document.getElementById("menuGrid");
const tabButtons = document.querySelectorAll(".tab-btn");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const reservationForm = document.getElementById("reservationForm");
const formFeedback = document.getElementById("formFeedback");
const resDateInput = document.getElementById("resDate");

function renderMenu(category = "all") {
  const filtered =
    category === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === category);

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-item">
        <div class="menu-info">
          <div class="menu-meta">
            <span class="menu-tag">${item.tag}</span>
            <span class="menu-item-price">${item.price}</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </div>
        <div class="menu-hover-preview" aria-hidden="true">
          <img src="${item.image}" alt="" />
        </div>
      </article>
    `
    )
    .join("");
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.category);
  });
});

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

if (resDateInput) {
  const today = new Date().toISOString().split("T")[0];
  resDateInput.min = today;
  resDateInput.value = today;
}

if (reservationForm) {
  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const date = document.getElementById("resDate").value;
    const time = document.getElementById("resTime").value;
    const guests = document.getElementById("resGuests").value;
    const area = document.getElementById("resArea").value;

    formFeedback.textContent = `✦ Thank you, ${name}. Your royal table for ${guests} in the ${area} is confirmed for ${date} at ${time}.`;
    reservationForm.reset();
    if (resDateInput) {
      resDateInput.value = date;
    }
  });
}

if (menuGrid) {
  renderMenu("all");
}

// Scroll Reveal Animation
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

function initScrollReveal() {
  const targets = document.querySelectorAll(
    "section:not(.hero), .dish-card, .quote-card, .package-card, .gallery-item, .pillar"
  );
  targets.forEach((el, index) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(index % 4) * 70}ms`;
    revealObserver.observe(el);
  });
}

initScrollReveal();

// Custom Royal Select Dropdowns
document.querySelectorAll(".royal-select").forEach((selectEl) => {
  const trigger = selectEl.querySelector(".royal-select-trigger");
  const triggerText = trigger.querySelector("span");
  const hiddenInput = selectEl.querySelector("input[type='hidden']");
  const options = selectEl.querySelectorAll(".royal-select-menu li");

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    document.querySelectorAll(".royal-select.open").forEach((other) => {
      if (other !== selectEl) other.classList.remove("open");
    });
    selectEl.classList.toggle("open");
  });

  options.forEach((opt) => {
    opt.addEventListener("click", () => {
      options.forEach((o) => o.classList.remove("selected"));
      opt.classList.add("selected");
      triggerText.textContent = opt.dataset.value;
      hiddenInput.value = opt.dataset.value;
      selectEl.classList.remove("open");
    });
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".royal-select.open").forEach((el) => {
    el.classList.remove("open");
  });
});
