/* =========================================================
   Skill Vault - main script
   ---------------------------------------------------------
   >>> THIS IS THE FILE YOU EDIT <<<
   1) Your phone numbers:  CONFIG below
   2) Products, prices and descriptions:  PRODUCTS below
   ========================================================= */

/* ---------- 1) YOUR NUMBERS (EDIT HERE) ---------- */
var CONFIG = {
  // EDIT: your JazzCash number, e.g. "0300 1234567"
  jazzcashNumber: "YOUR_JAZZCASH_NUMBER",
  // EDIT: the number customers send their SMS to, e.g. "03001234567"
  // Use digits only (no spaces) so the Send SMS button works reliably.
  smsNumber: "YOUR_SMS_NUMBER",
  // EDIT: currency label shown before prices
  currency: "Rs."
};

/* ---------- 2) YOUR PRODUCTS (EDIT HERE) ----------
   For each product you can change:
     title       - the product name
     description - the short text on the card
     price       - a number only (placeholder prices below, change them!)
     icon        - any emoji
     badge       - optional small label, e.g. "Best Value" (or remove the line)
     special     - true = highlighted gold border (bundle)
     placeholder - true = empty "coming soon" card, Buy button is disabled.
                   To use card 6: change the text, set a price, and set
                   placeholder to false.
*/
var PRODUCTS = [
  {
    title: "Turn Waste Into Money",
    description: "Business and side income ideas: learn how to start small and earn from things others throw away. (EDIT THIS TEXT)",
    price: 500,
    icon: "\u267B\uFE0F"
  },
  {
    title: "Computer Science Essentials",
    description: "Core computer science books: programming basics, data structures and how computers work. (EDIT THIS TEXT)",
    price: 600,
    icon: "\uD83D\uDCBB"
  },
  {
    title: "Cyber Security Library",
    description: "Cyber security books for beginners: protect accounts, understand threats and learn safe practices. (EDIT THIS TEXT)",
    price: 700,
    icon: "\uD83D\uDEE1\uFE0F"
  },
  {
    title: "Machine Learning Starter Pack",
    description: "Machine learning books to take you from zero to your first models. (EDIT THIS TEXT)",
    price: 800,
    icon: "\uD83E\uDDE0"
  },
  {
    title: "Trading Mastery Bundle",
    description: "A special bundle of 8 trading PDFs in one pack. Best price for the full set. (EDIT THIS TEXT)",
    price: 1500,
    icon: "\uD83D\uDCC8",
    badge: "Best Value",
    special: true
  },
  {
    title: "New Product Coming Soon",
    description: "This empty card is saved for your next product. Edit it in js/main.js.",
    price: 0,
    icon: "\u2728",
    placeholder: true
  }
];

/* =========================================================
   Code below normally does not need editing.
   ========================================================= */
(function () {
  "use strict";

  // Mark that JS is running (CSS uses this to enable reveal animations).
  document.documentElement.classList.add("js");

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function formatPrice(n) { return CONFIG.currency + " " + Number(n).toLocaleString("en-US"); }

  /* ---------- Fill numbers into the page ---------- */
  $$(".js-jazzcash").forEach(function (el) { el.textContent = CONFIG.jazzcashNumber; });
  $$(".js-sms").forEach(function (el) { el.textContent = CONFIG.smsNumber; });
  $$(".js-sms-link").forEach(function (el) {
    el.href = "sms:" + cleanNumber(CONFIG.smsNumber);
  });
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function cleanNumber(n) { return String(n).replace(/[^\d+]/g, ""); }

  /* ---------- Build product cards ---------- */
  var grid = $("#productGrid");
  PRODUCTS.forEach(function (p, i) {
    var card = document.createElement("article");
    card.className = "glass card" + (p.special ? " card--special" : "") + (p.placeholder ? " card--empty" : "");
    card.setAttribute("data-reveal", "");

    if (p.badge) {
      var badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = p.badge;
      card.appendChild(badge);
    }

    var icon = document.createElement("div");
    icon.className = "card__icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = p.icon || "\uD83D\uDCD8";
    card.appendChild(icon);

    var h = document.createElement("h3");
    h.textContent = p.title;
    card.appendChild(h);

    var d = document.createElement("p");
    d.className = "card__desc";
    d.textContent = p.description;
    card.appendChild(d);

    var foot = document.createElement("div");
    foot.className = "card__foot";

    var price = document.createElement("div");
    price.className = "card__price";
    price.textContent = p.placeholder ? "Soon" : formatPrice(p.price);
    foot.appendChild(price);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn--primary";
    btn.textContent = p.placeholder ? "Coming soon" : "Buy";
    if (p.placeholder) {
      btn.disabled = true;
    } else {
      btn.addEventListener("click", function () { openModal(p, btn); });
    }
    foot.appendChild(btn);

    card.appendChild(foot);
    grid.appendChild(card);
  });

  /* ---------- Buy popup ---------- */
  var modal = $("#modal");
  var box = $(".modal__box", modal);
  var lastFocus = null;
  var currentProduct = null;

  function buildSmsLink(p) {
    // Message text is pre-filled; the customer only adds the transaction ID and Gmail.
    var body = "Hello Skill Vault, I want to buy: " + p.title +
      " (" + formatPrice(p.price) + ").\nTransaction ID: \nMy Gmail: ";
    return "sms:" + cleanNumber(CONFIG.smsNumber) + "?body=" + encodeURIComponent(body);
  }

  function openModal(p, trigger) {
    currentProduct = p;
    lastFocus = trigger || document.activeElement;
    $("#mTitle").textContent = p.title;
    $("#mPrice").textContent = formatPrice(p.price);
    $("#mAmount").textContent = formatPrice(p.price);
    $("#mJazz").textContent = CONFIG.jazzcashNumber;
    $("#mSms").textContent = CONFIG.smsNumber;
    $("#smsBtn").setAttribute("href", buildSmsLink(p));
    $("#copyNote").textContent = "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    box.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    currentProduct = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $$("[data-close]", modal).forEach(function (el) { el.addEventListener("click", closeModal); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  /* Copy number (works on old phones too, with a fallback) */
  function copyText(text, label) {
    var note = $("#copyNote");
    function ok() { note.textContent = label + " copied!"; }
    function fail() { note.textContent = "Could not copy. Please type the number by hand."; }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok, function () { legacy(); });
    } else { legacy(); }
    function legacy() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        var done = document.execCommand("copy");
        document.body.removeChild(ta);
        done ? ok() : fail();
      } catch (err) { fail(); }
    }
  }
  $("#copyJazz").addEventListener("click", function () { copyText(CONFIG.jazzcashNumber, "JazzCash number"); });
  $("#copySms").addEventListener("click", function () { copyText(CONFIG.smsNumber, "SMS number"); });

  /* ---------- Mobile menu ---------- */
  var toggle = $("#navToggle");
  var links = $("#navLinks");
  function setMenu(open) {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () { setMenu(!links.classList.contains("is-open")); });
  $$("a", links).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  var revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var t = en.target;
          t.classList.add("is-in");
          io.unobserve(t);
          // After the entrance animation, hand transitions back to normal hover effects.
          setTimeout(function () { t.style.transitionDelay = ""; t.classList.add("done"); }, 1000);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    revealEls.forEach(function (el, i) {
      // small stagger so grids animate one after another
      el.style.transitionDelay = (i % 4) * 80 + "ms";
      io.observe(el);
    });
  } else {
    // Very old browser: just show everything.
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
