/* ==========================================================
   SHEET.JS: renders a case study in the "sheet" design.
   Used by project.html for any project in content.js that
   sets  layout: "sheet".  All the words come from content.js.
   ========================================================== */

NZ.sheet = function (p, host) {
  "use strict";

  var esc = NZ.esc;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var CHEV = '<svg viewBox="0 0 12 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 2l8 8-8 8"/></svg>';

  /* phrases listed under `links` in content.js become links */
  function linkify(html) {
    var links = p.links || {};
    Object.keys(links).forEach(function (phrase) {
      var ext = /^https?:/.test(links[phrase]);
      html = html.split(esc(phrase)).join(
        '<a class="sh-link" href="' + esc(links[phrase]) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" +
        esc(phrase) + "</a>");
    });
    return html;
  }
  /* blank line = new paragraph, single line break = new line */
  function paras(t) {
    return String(t || "").split(/\n\n+/).map(function (chunk) {
      return "<p>" + linkify(esc(chunk)).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }
  function delay(i, step) { return ' style="transition-delay:' + (i * (step || 0.08)).toFixed(2) + 's"'; }

  /* ---------- hero ---------- */
  var hero =
    '<section class="sh-hero">' +
      (p.hero ? '<img class="sh-hero-img" src="assets/img/' + esc(p.hero) + '" alt="" onerror="this.remove()">' : "") +
      '<span class="sh-grain" aria-hidden="true"></span>' +
      '<nav class="sh-crumb sh-in" aria-label="Breadcrumb">' +
        '<a href="index.html">Home</a>' + CHEV +
        '<a href="work.html">Projects</a>' + CHEV +
        '<span aria-current="page">' + esc(p.title) + "</span>" +
      "</nav>" +
      (p.eyebrow ? '<p class="sh-eyebrow sh-in" style="--d:.12s">' + esc(p.eyebrow) + "</p>" : "") +
      '<h1 class="sh-title sh-in" style="--d:.2s">' + esc(p.title) + "</h1>" +
      '<p class="sh-sub sh-in" style="--d:.32s">' + esc(p.heroSubtitle || p.subtitle) + "</p>" +
    "</section>";

  /* ---------- meta + summary ---------- */
  var meta = (p.meta || []).map(function (m, i) {
    return '<div class="rise"' + delay(i, 0.1) + ">" + (m.k ? "<dt>" + esc(m.k) + "</dt>" : "") + "<dd>" + esc(m.v) + "</dd></div>";
  }).join("");

  var intro =
    '<section class="sh-intro">' +
      '<dl class="sh-meta">' + meta + "</dl>" +
      (p.summary
        ? '<article class="tk tk-yellow sh-summary rise" aria-labelledby="h-sum"><div class="tk-face">' +
            '<h2 class="sh-h" id="h-sum">' + esc(p.summary.heading) + "</h2>" +
            '<div class="sh-text">' + paras(p.summary.body) + "</div>" +
          "</div></article>"
        : "") +
    "</section>";

  /* ---------- problem ---------- */
  var problem =
    '<section class="sh-problem" aria-labelledby="h-prob">' +
      '<span class="sh-rule draw" aria-hidden="true"></span>' +
      '<div class="sh-band"><h2 class="sh-h rise" id="h-prob">' + esc(p.problem.heading) + "</h2></div>" +
      '<span class="sh-rule draw-r" aria-hidden="true"></span>' +
      '<div class="sh-text rise">' + paras(p.problem.body) + "</div>" +
    "</section>";

  /* ---------- the study ---------- */
  var rows = p.process.map(function (s, i) {
    return '<li class="sh-row">' +
      '<span class="sh-rule ' + (i % 2 ? "draw-r" : "draw") + '" aria-hidden="true"></span>' +
      '<div class="sh-row-in">' +
        '<p class="sh-num rise" aria-hidden="true">' + (i + 1) + "</p>" +
        '<h3 class="sh-step rise"' + delay(1) + ">" + esc(s.step) + "</h3>" +
        '<div class="sh-text rise"' + delay(2) + ">" + paras(s.body) + "</div>" +
      "</div></li>";
  }).join("");

  var study =
    '<section class="sh-study" aria-labelledby="h-proc">' +
      '<span class="sh-grain" aria-hidden="true"></span>' +
      '<h2 class="sh-study-h rise" id="h-proc">' + esc(p.processHeading || "The process") + "</h2>" +
      '<ol class="sh-rows">' + rows + "</ol>" +
    "</section>";

  /* ---------- results, what it sets up, reflection ---------- */
  var after =
    '<section class="sh-after">' +
      '<article class="tk tk-olive sh-results rise" aria-labelledby="h-res"><div class="tk-face">' +
        '<h2 class="sh-h" id="h-res">' + esc(p.results.heading) + "</h2>" +
        '<div class="sh-text">' + paras(p.results.body) + "</div>" +
      "</div></article>" +
      (p.setsUp
        ? '<div class="sh-sets"><h2 class="sh-h rise">' + esc(p.setsUp.heading) + "</h2>" +
          '<div class="sh-text rise"' + delay(1, 0.12) + ">" + paras(p.setsUp.body) + "</div></div>"
        : "") +
      (p.reflection
        ? '<div class="sh-took">' +
            '<span class="sh-rule draw" aria-hidden="true"></span>' +
            '<div class="sh-band"><h2 class="sh-h rise">' + esc(p.reflectionHeading || "Reflection") + "</h2></div>" +
            '<span class="sh-rule draw-r" aria-hidden="true"></span>' +
            '<div class="sh-text rise">' + paras(p.reflection) + "</div>" +
          "</div>"
        : "") +
    "</section>";

  host.innerHTML = '<div class="sh">' + hero + intro + problem + study + after + "</div>";
  document.querySelector(".board").classList.add("is-sheet");

  NZ.boot({ current: "work.html", accent: "design" });
  NZ.observeAll();

  if (reduced) return;

  /* the photo drifts a little slower than the page */
  var img = host.querySelector(".sh-hero-img");
  var heroEl = host.querySelector(".sh-hero");
  var ticking = false;
  function drift() {
    ticking = false;
    if (!img || window.innerWidth < 600) return;
    var y = Math.min(window.scrollY, heroEl.offsetHeight);
    img.style.setProperty("--py", (y * 0.16).toFixed(1) + "px");
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(drift); }
  }, { passive: true });

  /* the step crossing the middle of the screen lights its number */
  if (typeof IntersectionObserver !== "undefined") {
    var line = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle("is-on", en.isIntersecting); });
    }, { rootMargin: "-46% 0px -46% 0px", threshold: 0 });
    host.querySelectorAll(".sh-row").forEach(function (r) { line.observe(r); });
  }
};
