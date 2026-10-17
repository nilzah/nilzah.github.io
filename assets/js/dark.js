/* ==========================================================
   DARK.JS: renders a case study in the "dark" design.
   Used by project.html for any project in content.js that
   sets  layout: "dark"  (first used for Barstow).
   All the words come from content.js.

   The page is one dark sheet. Sections alternate between a
   left and a right column, and a section can carry a margin
   note that explains one term, set in the opposite column.
   ========================================================== */

NZ.dark = function (p, host) {
  "use strict";

  var esc = NZ.esc;
  var CHEV = '<svg viewBox="0 0 12 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 2l8 8-8 8"/></svg>';
  var noteCount = 0;

  /* **bold**, linked phrases, and the first appearance of a note's term */
  function inline(text, note, noteId) {
    var html = esc(text);
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    var links = p.links || {};
    Object.keys(links).forEach(function (phrase) {
      var ext = /^https?:/.test(links[phrase]);
      html = html.split(esc(phrase)).join(
        '<a class="sh-link" href="' + esc(links[phrase]) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" +
        esc(phrase) + "</a>");
    });
    if (note && note.term) {
      var t = esc(note.term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      html = html.replace(new RegExp("\\b" + t + "\\b"), function (m) {
        return '<span class="dk-term" data-note="' + noteId + '" aria-describedby="' + noteId + '">' + m + "</span>";
      });
    }
    return html;
  }
  /* blank line = new paragraph, single line break = new line */
  function paras(t, note, noteId) {
    var used = false;
    return String(t || "").split(/\n\n+/).map(function (chunk) {
      var html = inline(chunk, used ? null : note, noteId);
      if (html.indexOf("dk-term") > -1) used = true;
      return "<p>" + html.replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  function noteHtml(note, id, side) {
    return '<aside class="dk-note dk-note-' + side + ' rise" id="' + id + '" data-note="' + id + '">' +
      "<p><strong>" + esc(note.term) + "</strong>: " + esc(note.text) + "</p></aside>";
  }

  /* one section: heading and text in `side`, its note (if any) in the other column */
  function section(s, side, opts) {
    if (!s) return "";
    opts = opts || {};
    var id = s.note ? "dk-note-" + (++noteCount) : "";
    var other = side === "l" ? "r" : "l";
    var hid = "dk-h-" + (opts.key || side + noteCount);
    return '<section class="dk-row dk-' + (opts.key || "sec") + '" aria-labelledby="' + hid + '">' +
      '<div class="dk-col dk-' + side + '">' +
        '<h2 class="sh-h dk-h rise" id="' + hid + '">' + esc(s.heading) + "</h2>" +
        '<div class="sh-text dk-body rise">' + paras(s.body, s.note, id) + "</div>" +
      "</div>" +
      ((opts.rule || s.note)
        ? '<div class="dk-col dk-' + other + ' dk-side">' +
            (opts.rule ? '<span class="sh-rule dk-rule ' + (other === "r" ? "draw-r" : "draw") + '" aria-hidden="true"></span>' : "") +
            (s.note ? noteHtml(s.note, id, other) : "") +
          "</div>"
        : "") +
    "</section>";
  }

  /* ---------- hero ---------- */
  var hero =
    '<header class="dk-hero">' +
      '<nav class="sh-crumb sh-in" aria-label="Breadcrumb">' +
        '<a href="index.html">Home</a>' + CHEV +
        '<a href="work.html">Projects</a>' + CHEV +
        '<span aria-current="page">' + esc(p.title) + "</span>" +
      "</nav>" +
      (p.eyebrow ? '<p class="sh-eyebrow sh-in" style="--d:.12s">' + esc(p.eyebrow) + "</p>" : "") +
      '<h1 class="sh-title sh-in" style="--d:.2s">' + esc(p.title) + "</h1>" +
      '<p class="sh-sub sh-in" style="--d:.32s">' + esc(p.heroSubtitle || p.subtitle) + "</p>" +
      '<dl class="dk-meta">' +
        (p.meta || []).map(function (m, i) {
          return '<div class="sh-in" style="--d:' + (0.42 + i * 0.08).toFixed(2) + 's">' +
            (m.k ? "<dt>" + esc(m.k) + "</dt>" : "") + "<dd>" + esc(m.v) + "</dd></div>";
        }).join("") +
      "</dl>" +
      '<span class="sh-rule dk-meta-rule draw" aria-hidden="true"></span>' +
    "</header>";

  /* ---------- the photo between the problem and the study ---------- */
  var photo = p.photo
    ? '<figure class="dk-row dk-photo"><div class="dk-col dk-r">' +
        '<div class="dk-frame rise"><img src="assets/img/' + esc(p.photo.src) + '" alt="' + esc(p.photo.alt || "") +
        '" loading="lazy" onerror="this.closest(\'.dk-photo\').remove()"></div>' +
      "</div></figure>"
    : "";

  var reflection = p.reflection
    ? section({ heading: p.reflectionHeading || "Reflection", body: p.reflection }, "r", { key: "took" })
    : "";

  host.innerHTML = '<div class="sh dk">' +
    hero +
    section(p.summary, "r", { key: "summary" }) +
    section(p.problem, "l", { key: "problem", rule: true }) +
    photo +
    section(p.study, "r", { key: "study" }) +
    section(p.results, "l", { key: "results" }) +
    section(p.setsUp, "l", { key: "sets" }) +
    reflection +
  "</div>";
  document.querySelector(".board").classList.add("is-dark");

  NZ.boot({ current: "work.html", accent: "research" });
  NZ.observeAll();

  /* a term and its note light up together, from either side */
  host.querySelectorAll("[data-note]").forEach(function (el) {
    var id = el.getAttribute("data-note");
    function set(on) {
      host.querySelectorAll('[data-note="' + id + '"]').forEach(function (x) { x.classList.toggle("is-lit", on); });
    }
    el.addEventListener("mouseenter", function () { set(true); });
    el.addEventListener("mouseleave", function () { set(false); });
  });
};
