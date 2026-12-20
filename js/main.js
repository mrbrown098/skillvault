/* =========================================================
   Skill Vault - main script
   ---------------------------------------------------------
   >>> THIS IS THE FILE YOU EDIT <<<
   1) Contact numbers ........ CONFIG
   2) Products and prices .... PRODUCTS
   3) Filter categories ...... CATEGORIES
   ========================================================= */

/* ---------- 1) CONTACT NUMBERS (EDIT HERE) ----------
   Use the international format with +92. The site shows it nicely
   formatted and copies the local format (03XX...) for JazzCash. */
var CONFIG = {
  jazzcashNumber: "+923207408573",
  smsNumber: "+923207408573",
  currency: "Rs.",
  siteUrl: "https://mrbrown098.github.io/skillvault/"
};

/* ---------- 3) FILTER CATEGORIES ----------
   The "key" must match the "category" of each product below. */
var CATEGORIES = [
  { key: "all",      label: "All bundles" },
  { key: "business", label: "Business & Finance" },
  { key: "tech",     label: "Tech & Security" },
  { key: "creative", label: "Creative Skills" },
  { key: "office",   label: "Office & Basics" }
];

/* ---------- 2) PRODUCTS (EDIT HERE) ----------
   Per product:
     category    - one of the keys above (not "all")
     title       - product name
     description - 1-2 sentence summary shown on the card
     includes    - up to 4 short bullet points ("what you learn")
     pdfs        - text shown as the bundle size, e.g. "8-10 PDFs"
                   (leave "" to show a generic "PDF bundle")
     price       - number only. prices in PKR, edit any time
     icon        - any emoji
     badge       - optional label such as "Best Value"
     special     - true = gold highlighted card
     placeholder - true = empty "coming soon" card (Buy disabled)
   Tip: make sure the bullet points match what is really inside your PDFs. */
var PRODUCTS = [
  {
    category: "business",
    title: "Turn Waste Into Money",
    description: "A practical guide to starting a low-cost business around recycling, resale and reuse. Built for people who want extra income with very little capital.",
    includes: ["Low-investment business ideas", "Sourcing and selling materials", "Pricing and profit basics", "Growing from side income to a business"],
    pdfs: "",
    price: 6000,
    icon: "\u267B\uFE0F"
  },
  {
    category: "business",
    title: "Trading Mastery Bundle",
    description: "Eight trading PDFs in one structured pack, from market basics to risk management and trading psychology. The most complete set in our library.",
    includes: ["Market and chart fundamentals", "Technical analysis methods", "Risk and money management", "Trading psychology and discipline"],
    pdfs: "8 PDFs",
    price: 15000,
    icon: "\uD83D\uDCC8",
    badge: "Best Value",
    special: true
  },
  {
    category: "business",
    title: "Accounting Fundamentals",
    description: "Learn how money is recorded, tracked and reported. A clear path from bookkeeping basics to financial statements for students, shop owners and job seekers.",
    includes: ["Bookkeeping and double entry", "Ledgers, trial balance, statements", "Inventory, payroll and tax basics", "Practical examples for small business"],
    pdfs: "8-10 PDFs",
    price: 7500,
    icon: "\uD83E\uDDFE"
  },
  {
    category: "tech",
    title: "Computer Science Essentials",
    description: "The core ideas behind modern computing, explained in order: programming logic, data structures, how computers work and how software is built.",
    includes: ["Programming fundamentals", "Data structures and algorithms", "Operating systems and networks", "Databases and software basics"],
    pdfs: "",
    price: 8000,
    icon: "\uD83D\uDCBB"
  },
  {
    category: "tech",
    title: "Cyber Security Library",
    description: "A defensive introduction to cyber security. Understand common threats and learn how to protect accounts, devices and networks.",
    includes: ["Threats, attacks and defences", "Passwords, accounts and privacy", "Network and web security basics", "Security careers and certifications"],
    pdfs: "",
    price: 8500,
    icon: "\uD83D\uDEE1\uFE0F"
  },
  {
    category: "tech",
    title: "Ethical Hacking Course Bundle",
    description: "A structured course for learning how systems are tested and secured, with a strong focus on legal, authorised practice and responsible use.",
    includes: ["Penetration testing methodology", "Reconnaissance and scanning", "Web and network vulnerabilities", "Lab setup, tools and legal ethics"],
    pdfs: "8-10 PDFs",
    price: 12500,
    icon: "\uD83D\uDD10"
  },
  {
    category: "tech",
    title: "Machine Learning Starter Pack",
    description: "Start with machine learning without the confusion. Concepts, maths and first models, presented in a beginner friendly order.",
    includes: ["Core ML concepts and workflow", "Essential maths and statistics", "Python for data work", "Building and evaluating models"],
    pdfs: "",
    price: 9000,
    icon: "\uD83E\uDDE0"
  },
  {
    category: "tech",
    title: "Mobile Software Learning",
    description: "Get real value from the phone in your pocket. Learn the most useful mobile apps and tools for work, study, design and earning.",
    includes: ["Productivity and office apps", "Mobile photo and video editing", "File, cloud and document tools", "Using apps for freelance work"],
    pdfs: "8-10 PDFs",
    price: 7000,
    icon: "\uD83D\uDCF1"
  },
  {
    category: "creative",
    title: "Graphic Designing Course Bundle",
    description: "Learn design from the ground up: layout, colour, typography and branding, plus the tools professionals use to deliver client-ready work.",
    includes: ["Design principles and colour theory", "Typography and layout", "Logo and brand identity", "Photoshop, Illustrator and Canva workflows"],
    pdfs: "8-10 PDFs",
    price: 10000,
    icon: "\uD83C\uDFA8"
  },
  {
    category: "creative",
    title: "Video Editing Course Bundle",
    description: "Turn raw footage into polished videos. Covers editing fundamentals and complete workflows for social media, YouTube and client projects.",
    includes: ["Editing basics and storytelling", "Cuts, transitions and pacing", "Audio, colour and text effects", "Exporting for YouTube and social media"],
    pdfs: "8-10 PDFs",
    price: 11000,
    icon: "\uD83C\uDFAC"
  },
  {
    category: "office",
    title: "MS Office Complete Course",
    description: "Master the tools every office and classroom expects: Word, Excel, PowerPoint and more, taught step by step with practical exercises.",
    includes: ["Word: documents and formatting", "Excel: formulas, tables and charts", "PowerPoint: professional slides", "Productivity shortcuts and tips"],
    pdfs: "8-10 PDFs",
    price: 6500,
    icon: "\uD83D\uDCCA"
  },
  {
    category: "office",
    title: "Basic Computer Learning",
    description: "Everything a beginner needs to use a computer with confidence: from the very first click to files, internet, email and everyday software.",
    includes: ["Computer parts and how they work", "Windows, files and folders", "Internet, email and online safety", "Typing and everyday software"],
    pdfs: "8-10 PDFs",
    price: 5500,
    icon: "\uD83D\uDDA5\uFE0F"
  }
];

/* =========================================================
   Code below normally does not need editing.
   ========================================================= */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Helpers ---------- */
  function digits(n) { return String(n).replace(/\D/g, ""); }
  function cleanNumber(n) { return String(n).replace(/[^\d+]/g, ""); }
  // +923207408573 -> "+92 320 7408573" (falls back to the raw text for placeholders)
  function prettyNumber(n) {
    var d = digits(n);
    if (/^92\d{10}$/.test(d)) return "+92 " + d.slice(2, 5) + " " + d.slice(5);
    return String(n);
  }
  // +923207408573 -> "03207408573" (what people type into JazzCash)
  function localNumber(n) {
    var d = digits(n);
    if (/^92\d{10}$/.test(d)) return "0" + d.slice(2);
    return String(n);
  }
  function formatPrice(n) { return CONFIG.currency + " " + Number(n).toLocaleString("en-US"); }
  function pdfLabel(p) { return p.pdfs ? "Bundle of " + p.pdfs : "PDF bundle"; }

  /* ---------- Fill numbers into the page ---------- */
  $$(".js-jazzcash").forEach(function (el) { el.textContent = prettyNumber(CONFIG.jazzcashNumber); });
  $$(".js-sms").forEach(function (el) { el.textContent = prettyNumber(CONFIG.smsNumber); });
  $$(".js-sms-link").forEach(function (el) { el.href = "sms:" + cleanNumber(CONFIG.smsNumber); });
  $$(".js-count").forEach(function (el) {
    el.textContent = PRODUCTS.filter(function (p) { return !p.placeholder; }).length;
  });
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Product cards ---------- */
  var grid = $("#productGrid");
  var filterBar = $("#filters");
  var emptyMsg = $("#emptyMsg");
  var catLabel = {};
  CATEGORIES.forEach(function (c) { catLabel[c.key] = c.label; });

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var cards = [];
  PRODUCTS.forEach(function (p) {
    var card = el("article", "glass card" + (p.special ? " card--special" : "") + (p.placeholder ? " card--empty" : ""));
    card.setAttribute("data-category", p.category || "");
    card.setAttribute("data-reveal", "");

    if (p.badge) card.appendChild(el("span", "badge", p.badge));

    var top = el("div", "card__top");
    var icon = el("div", "card__icon", p.icon || "\uD83D\uDCD8");
    icon.setAttribute("aria-hidden", "true");
    top.appendChild(icon);
    top.appendChild(el("span", "card__cat", catLabel[p.category] || ""));
    card.appendChild(top);

    card.appendChild(el("h3", null, p.title));
    card.appendChild(el("p", "card__desc", p.description));

    if (p.includes && p.includes.length) {
      var ul = el("ul", "card__list");
      p.includes.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      card.appendChild(ul);
    }

    if (!p.placeholder) card.appendChild(el("p", "card__meta", "\uD83D\uDCE6 " + pdfLabel(p) + " \u00B7 Private delivery"));

    var foot = el("div", "card__foot");
    foot.appendChild(el("div", "card__price", p.placeholder ? "Soon" : formatPrice(p.price)));
    var btn = el("button", "btn btn--primary", p.placeholder ? "Coming soon" : "Buy now");
    btn.type = "button";
    if (p.placeholder) btn.disabled = true;
    else btn.addEventListener("click", function () { openModal(p, btn); });
    foot.appendChild(btn);
    card.appendChild(foot);

    grid.appendChild(card);
    cards.push(card);
  });

  /* ---------- Filters ---------- */
  var chips = {};
  CATEGORIES.forEach(function (c) {
    var b = el("button", "chip", c.label);
    b.type = "button";
    b.setAttribute("data-filter", c.key);
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () { setFilter(c.key); });
    filterBar.appendChild(b);
    chips[c.key] = b;
  });

  function setFilter(key) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = key === "all" || card.getAttribute("data-category") === key;
      card.hidden = !match;
      if (match) { shown++; card.classList.add("is-in"); }
    });
    Object.keys(chips).forEach(function (k) {
      var on = k === key;
      chips[k].classList.toggle("is-active", on);
      chips[k].setAttribute("aria-pressed", on ? "true" : "false");
    });
    emptyMsg.hidden = shown !== 0;
  }
  setFilter("all");

  // "Find your solution" cards jump to the products with the right filter
  $$("[data-goto-filter]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      setFilter(a.getAttribute("data-goto-filter"));
      var target = $("#products");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ---------- Buy popup ---------- */
  var modal = $("#modal");
  var box = $(".modal__box", modal);
  var lastFocus = null;

  function buildSmsLink(p) {
    var body = "Hello Skill Vault, I want to buy: " + p.title + " (" + formatPrice(p.price) + ").\n" +
      "Transaction ID: \nMy Gmail: ";
    return "sms:" + cleanNumber(CONFIG.smsNumber) + "?body=" + encodeURIComponent(body);
  }

  function openModal(p, trigger) {
    lastFocus = trigger || document.activeElement;
    $("#mTitle").textContent = p.title;
    $("#mPrice").textContent = formatPrice(p.price);
    $("#mAmount").textContent = formatPrice(p.price);
    $("#mBundle").textContent = pdfLabel(p);
    $("#mJazz").textContent = prettyNumber(CONFIG.jazzcashNumber);
    $("#mSms").textContent = prettyNumber(CONFIG.smsNumber);
    $("#smsBtn").setAttribute("href", buildSmsLink(p));
    $("#copyNote").textContent = "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    box.focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$("[data-close]", modal).forEach(function (e) { e.addEventListener("click", closeModal); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  function copyText(text, label) {
    var note = $("#copyNote");
    function ok() { note.textContent = label + " copied: " + text; }
    function fail() { note.textContent = "Could not copy. Please type the number by hand."; }
    function legacy() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select(); ta.setSelectionRange(0, ta.value.length);
        var done = document.execCommand("copy");
        document.body.removeChild(ta);
        done ? ok() : fail();
      } catch (err) { fail(); }
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, legacy);
    else legacy();
  }
  $("#copyJazz").addEventListener("click", function () { copyText(localNumber(CONFIG.jazzcashNumber), "JazzCash number"); });
  $("#copySms").addEventListener("click", function () { copyText(localNumber(CONFIG.smsNumber), "SMS number"); });

  /* ---------- Mobile menu ---------- */
  var toggle = $("#navToggle"), links = $("#navLinks");
  function setMenu(open) {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () { setMenu(!links.classList.contains("is-open")); });
  $$("a", links).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  /* ---------- Search engine data (helps people find the site) ---------- */
  try {
    var ld = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Skill Vault PDF course bundles",
      "itemListElement": PRODUCTS.filter(function (p) { return !p.placeholder; }).map(function (p, i) {
        return {
          "@type": "ListItem", "position": i + 1,
          "item": {
            "@type": "Product", "name": p.title, "description": p.description,
            "brand": { "@type": "Brand", "name": "Skill Vault" },
            "offers": { "@type": "Offer", "price": String(p.price), "priceCurrency": "PKR", "availability": "https://schema.org/InStock", "url": CONFIG.siteUrl + "#products" }
          }
        };
      })
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.text = JSON.stringify(ld);
    document.head.appendChild(s);
  } catch (e) { /* not important */ }

  /* ---------- Scroll reveal ---------- */
  function observeReveal() {
    var revealEls = $$("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach(function (e) { e.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target;
        t.classList.add("is-in");
        io.unobserve(t);
        setTimeout(function () { t.style.transitionDelay = ""; t.classList.add("done"); }, 1000);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    revealEls.forEach(function (e, i) {
      e.style.transitionDelay = (i % 3) * 80 + "ms";
      io.observe(e);
    });
  }
  observeReveal();
})();
