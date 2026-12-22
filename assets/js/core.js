/* ==========================================================
   CORE.JS — shared behaviour for every page.
   Header, footer, the accent colour, scroll reveals, card
   connectors, and the card markup itself.
   Pages call NZ.boot() once their own content is in the DOM.
   ========================================================== */

window.NZ = (function () {
  "use strict";

  var ease = "cubic-bezier(.22,.7,.28,1)";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var board;

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function unit() { return Math.min(window.innerWidth, 1920) / 1920; }

  /* ---------- the visitor's choice, shared across the site ---------- */
  var KEY = "nz-view";
  function getView() {
    var v = { who: null, interest: "all" };
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var s = JSON.parse(raw);
        v.who = (s.who === "recruiter" || s.who === "peer") ? s.who : null;
        v.interest = (s.interest === "research" || s.interest === "design") ? s.interest : "all";
      }
    } catch (e) {}
    return v;
  }
  function setView(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }

  /* Projects in the order set for a filter (SITE.order in content.js):
     matching projects lead, the rest follow in the "all" order. */
  function sortProjects(list, interest) {
    var order = SITE.order || {}, all = order.all || [], own = order[interest] || all;
    function place(ids, p) { var i = ids.indexOf(p.slug); return i < 0 ? ids.length : i; }
    function off(p) { return interest !== "all" && (p.lens || []).indexOf(interest) < 0 ? 1 : 0; }
    return list.slice().sort(function (a, b) {
      var d = off(a) - off(b);
      if (d) return d;
      var ids = off(a) ? all : own;
      return place(ids, a) - place(ids, b);
    });
  }

  /* Design is the only choice that turns the page yellow.
     A case study page overrides this with its own category. */
  function paint(interest) {
    if (!board) return;
    board.classList.toggle("is-design", interest === "design");
  }

  /* ---------- header and footer ---------- */
  var NAV = [
    { href: "work.html",    label: "Projects" },
    { href: "about.html",   label: "About" },
    { href: "contact.html", label: "Contact" },
    { href: "anti.html", label: "Anti-portfolio" }
  ];

  /* ---------- light / dark (pages that opt in with boot({ themes: true })) ---------- */
  var themes = false;
  /* the site is light only (her call, 12 Dec); NUX opts out with theme: "dark" and stays dark */
  function theme() { return "light"; }
  function setTheme(t) {
    try { localStorage.setItem("nz-theme", t); } catch (e) {}
    document.documentElement.setAttribute("data-theme", t);
    var b = document.querySelector("[data-theme-tg] span");
    if (b) b.textContent = t === "light" ? "Dark" : "Light";
  }

  function header(current) {
    return '<header class="hd">' +
      '<p class="brand"><a href="index.html">NILZAH</a></p>' +
      '<nav class="nav" aria-label="Main">' +
        NAV.map(function (n) {
          return '<a href="' + n.href + '"' + (n.href === current ? ' aria-current="page"' : "") + ">" + n.label + "</a>";
        }).join("") +
      "</nav></header>";
  }

  function footer() {
    var ig = SITE.instagram || SITE.linkedin;
    // on the case-study grid (12 Dec): contacts in column 1, the invitation in
    // column 2; no email line, "Let's Talk" goes to the contact page (12 Dec)
    return '<footer class="foot foot-g">' +
      '<div class="foot-socs">' +
        '<a class="foot-soc" href="' + SITE.linkedin + '" rel="me">LinkedIn</a>' +
        '<a class="foot-soc" href="' + ig + '" rel="me">Instagram</a>' +
      '</div>' +
      '<div class="foot-main"><p class="foot-k">Get in touch!</p>' +
      '<a class="foot-big" href="contact.html" aria-label="Let’s Talk: go to the contact page">Let’s Talk</a>' +
      "</div></footer>";
  }

  /* ---------- scroll reveals, replayed on every pass ---------- */
  var io = null;
  if (!reduced && typeof IntersectionObserver !== "undefined") {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle("in", en.isIntersecting); });
    }, { rootMargin: "-6% 0px -8% 0px", threshold: 0 });
  }
  function observe(el) { if (!el) return; if (io) io.observe(el); else el.classList.add("in"); }
  function observeAll(root) {
    (root || document).querySelectorAll(".rise, .draw, .draw-r, .card, .tape").forEach(observe);
  }

  /* ---------- connectors ----------
     Each one runs from a card's bottom edge into the top of the next,
     inset 290 from whichever card sits further right so it is never
     flush against an edge. Colour comes from the card's own category. */
  var CAT = { research: "var(--cat-research)", design: "var(--cat-design)" };

  function layoutTapes(host) {
    host = host || document.querySelector("[data-cards]");
    if (!host) return;
    host.querySelectorAll(".tape").forEach(function (t) { t.remove(); });
    if (window.innerWidth <= 599) return;

    var cards = Array.prototype.slice.call(host.querySelectorAll(".card"));

    cards.forEach(function (c, i) {
      var next = cards[i + 1];
      if (!next) return;
      // Measure against the card itself, not the viewport, so the connector
      // keeps the same proportions whichever tier the page is in.
      var u = c.offsetWidth / 1325;
      var from = c.dataset.lens || "research";
      var to = next.dataset.lens || from;
      var start = c.offsetTop + c.offsetHeight - 52 * u;
      var end = next.offsetTop + 50 * u;
      var x = Math.max(c.offsetLeft, next.offsetLeft) + 290 * u;

      var t = document.createElement("span");
      t.className = "tape";
      t.setAttribute("aria-hidden", "true");
      t.style.left = x + "px";
      t.style.top = start + "px";
      t.style.width = 32 * u + "px";
      t.style.borderRadius = "0 0 " + 16 * u + "px " + 16 * u + "px";
      t.style.height = Math.max(90 * u, end - start) + "px";
      t.style.background = (from === to) ? CAT[from]
        : "linear-gradient(to bottom, " + CAT[from] + ", " + CAT[to] + ")";
      host.appendChild(t);
      observe(t);
    });
  }

  /* ---------- project card ---------- */
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><path d="M6 18 18 6M9 6h9v9"/></svg>';
  var OFF = ["o1", "o2", "o3"];
  var LENS_LABEL = { research: "Research & Development", design: "Design" };

  /* A project's primary category is the first lens listed, which is also
     the one the card label leads with, so colour and label always agree. */
  function lensOf(p) { return (p.lens || [])[0] === "design" ? "design" : "research"; }
  function catLabel(p) {
    var l = p.lens || [];
    if (l.length > 1) return (l[0] === "design" ? "Design &\nResearch" : "Research &\nDesign");
    return l[0] === "design" ? "Design" : "Research &\nDevelopment";
  }

  function projectCard(p, i, opts) {
    opts = opts || {};
    var lens = lensOf(p);
    var cls = ["card", OFF[i % 3], "short"];
    if (lens === "design") cls.push("olive");
    if (opts.off) cls.push("off");

    return '<article class="' + cls.join(" ") + '" data-lens="' + lens + '">' +
      '<p class="c-cat">' + esc(catLabel(p)) + "</p>" +
      '<p class="c-date">' + esc(p.year) + "</p>" +
      '<div class="c-left">' +
        '<h3 class="c-title">' + esc(p.title) + "</h3>" +
        '<p class="c-org">' + esc(p.context) + "</p>" +
      "</div>" +
      '<span class="c-tick" aria-hidden="true"></span>' +
      '<div class="c-right">' +
        '<p class="c-text">' + esc(p.subtitle) + "</p>" +
        (p.tags && p.tags.length
          ? '<ul class="c-tags">' + p.tags.slice(0, 4).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>"
          : "") +
      "</div>" +
      '<a class="c-go" href="project.html?p=' + encodeURIComponent(p.slug) +
        '" aria-label="Open the ' + esc(p.title) + ' case study">' + ARROW + "</a>" +
    "</article>";
  }

  /* ---------- boot ---------- */
  function boot(opts) {
    opts = opts || {};
    themes = opts.themes !== false;
    board = document.querySelector(".board");
    var hHost = document.querySelector("[data-header]");
    var fHost = document.querySelector("[data-footer]");
    if (hHost) hHost.innerHTML = header(opts.current || "");
    if (fHost) fHost.innerHTML = footer();
    if (!themes) document.documentElement.removeAttribute("data-theme");
    if (themes) {
      document.documentElement.setAttribute("data-theme", theme());
      var tg = document.querySelector("[data-theme-tg]");
      if (tg) tg.addEventListener("click", function () { setTheme(theme() === "light" ? "dark" : "light"); });
    }

    paint(opts.accent || getView().interest);
    observeAll();
    requestAnimationFrame(function () { layoutTapes(); observeAll(); });

    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt); rt = setTimeout(function () { layoutTapes(); }, 120);
    });
  }

  return {
    esc: esc, unit: unit, boot: boot, observe: observe, observeAll: observeAll,
    layoutTapes: layoutTapes, projectCard: projectCard, lensOf: lensOf,
    catLabel: catLabel, getView: getView, setView: setView, sortProjects: sortProjects, paint: paint,
    ARROW: ARROW, OFF: OFF, LENS_LABEL: LENS_LABEL
  };
})();
