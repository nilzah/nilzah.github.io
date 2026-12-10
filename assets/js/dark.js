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
  /* notes: "tooltip" in content.js shows each note as a hover tooltip on its term */
  var TIPS = p.notes === "tooltip";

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
        if (TIPS) {
          return '<span class="dk-term dk-tipterm" tabindex="0" aria-describedby="' + noteId + '">' + m +
            '<sup class="dk-i" aria-hidden="true">i</sup>' +
            '<span class="dk-tip" role="tooltip" id="' + noteId + '"><strong>' + esc(note.term) + "</strong>: " + esc(note.text) + "</span></span>";
        }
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
      (s.figure && s.figure.beside
        ? '<div class="dk-col dk-' + other + ' dk-beside">' + mediaHtml(s.figure) +
            (s.figure.caption ? '<p class="dk-cap rise">' + esc(s.figure.caption) + "</p>" : "") + "</div>"
        : "") +
      ((opts.rule || (s.note && !TIPS))
        ? '<div class="dk-col dk-' + other + ' dk-side">' +
            (opts.rule ? '<span class="sh-rule dk-rule ' + (other === "r" ? "draw-r" : "draw") + '" aria-hidden="true"></span>' : "") +
            (s.note && !TIPS ? noteHtml(s.note, id, other) : "") +
          "</div>"
        : "") +
    "</section>" +
    (s.figure && s.figure.beside ? "" : figure(s.figure));
  }

  /* an image or a looping video after a section.
     figure: { src, alt, caption, side: "l" | "r" | "wide", video, poster } */
  /* a carousel: { slides: [{ label, src, alt }], ratio: "w/h", bg } */
  function carousel(f) {
    var on = f.start || 0;
    var tabs = f.slides.map(function (sl, i) {
      return '<button type="button" role="tab" class="dk-car-tab' + (i === on ? " is-on" : "") + '" aria-selected="' + (i === on) + '" data-i="' + i + '">' + esc(sl.label) + "</button>";
    }).join("");
    var imgs = f.slides.map(function (sl, i) {
      return '<img class="dk-car-img' + (i === on ? " is-on" : "") + '" src="assets/img/' + esc(sl.src) + '" alt="' + esc(sl.alt || sl.label) + '" loading="lazy" draggable="false">';
    }).join("");
    var dots = f.dots ? '<div class="dk-car-dots" role="tablist">' + f.slides.map(function (sl, i) {
      return '<button type="button" role="tab" class="dk-car-tab dk-car-dot' + (i === on ? " is-on" : "") + '" aria-selected="' + (i === on) + '" aria-label="' + esc(sl.label || "Slide " + (i + 1)) + '"></button>';
    }).join("") + "</div>" : "";
    return '<div class="dk-car' + (f.dots ? " has-dots" : "") + (f.zoom ? " can-zoom" : "") + '" data-car' + (f.zoom ? " data-zoom" : "") + '>' +
        (f.dots ? "" : '<div class="dk-car-tabs" role="tablist">' + tabs + "</div>") +
        '<div class="dk-car-stage" style="aspect-ratio:' + esc(f.ratio || "16/10") + (f.bg ? ";background:" + esc(f.bg) : "") + '"' +
          (f.fit ? ' data-fit="' + esc(f.fit) + '"' : "") + ">" + imgs +
          '<button type="button" class="dk-car-arrow dk-car-prev" aria-label="Previous">&#8249;</button>' +
          '<button type="button" class="dk-car-arrow dk-car-next" aria-label="Next">&#8250;</button>' +
        "</div>" + dots + "</div>";
  }

  /* ---------- diagrams drawn in code (dark, transparent, with hover links) ----------
     figure: { diagram: { flow | map | matrix ... } }. Any element carrying data-k
     lights up, with every other element that shares one of its keys, on hover or focus. */
  function kAttr(keys) { return keys && keys.length ? ' data-k="' + esc(keys.join(" ")) + '" tabindex="0"' : ""; }
  function flowCard(c) {
    return '<div class="dg-card"' + kAttr(c.k) + ">" +
      (c.time ? '<span class="dg-time">' + esc(c.time) + "</span>" : "") +
      '<p class="dg-title">' + esc(c.title) + "</p>" +
      (c.text ? '<p class="dg-text">' + esc(c.text) + "</p>" : "") +
      (c.pair ? '<div class="dg-pair">' + c.pair.map(function (x) { return '<span class="dg-pill">' + esc(x) + "</span>"; })
        .join('<span class="dg-swap" aria-hidden="true">&#8644;</span>') + "</div>" +
        (c.pairNote ? '<p class="dg-pairnote">' + esc(c.pairNote) + "</p>" : "") : "") +
      "</div>";
  }
  function diagramHtml(d) {
    var out = "";
    if (d.legend) {
      out += '<div class="dg-legend">' + (d.legendLabel ? '<span class="dg-legend-k">' + esc(d.legendLabel) + "</span>" : "") +
        d.legend.map(function (t) { return '<span class="dg-tag"' + kAttr([t.k]) + ">" + esc(t.label) + "</span>"; }).join("") + "</div>";
    }
    if (d.flow) {
      out += '<div class="dg-flow">' + d.flow.map(function (st) {
        if (st.branch) {
          return '<div class="dg-branch"><span class="dg-branch-k">' + esc(st.label || "") + "</span>" +
            st.branch.map(flowCard).join("") + "</div>";
        }
        return flowCard(st);
      }).join('<span class="dg-arrow" aria-hidden="true"></span>') + "</div>";
    }
    if (d.map) {
      out += '<div class="dg-map"><div class="dg-goals">' + (d.map.goalsLabel ? '<p class="dg-colk">' + esc(d.map.goalsLabel) + "</p>" : "") +
        d.map.goals.map(function (g) { return '<div class="dg-goal"' + kAttr([g.k]) + "><p class=\"dg-title\">" + esc(g.label) + "</p>" +
          (g.text ? '<p class="dg-text">' + esc(g.text) + "</p>" : "") + "</div>"; }).join("") + "</div>" +
        '<div class="dg-groups">' + d.map.groups.map(function (gr) {
          return '<div class="dg-group"><p class="dg-colk">' + esc(gr.label) + "</p>" +
            gr.items.map(function (it) { return '<span class="dg-item"' + kAttr(it.k) + ">" + esc(it.label) + "</span>"; }).join("") + "</div>";
        }).join("") + "</div></div>";
    }
    if (d.matrix) {
      var m = d.matrix, rows = m.y.length, cols = m.x.length;
      var cells = "";
      for (var r = 0; r < rows; r++) {
        cells += '<span class="dg-ylab" style="grid-row:' + (r + 1) + '">' + esc(m.y[r]) + "</span>";
        for (var c = 0; c < cols; c++) {
          var level = (rows - 1 - r) + c, lab = m.levels[level] || "";
          cells += '<span class="dg-cell" tabindex="0" style="grid-row:' + (r + 1) + ";grid-column:" + (c + 2) +
            ";--a:" + (0.06 + level * 0.13).toFixed(2) + '"><span class="dg-cell-t">' + esc(lab) + "</span></span>";
        }
      }
      cells += m.x.map(function (x, c) { return '<span class="dg-xlab" style="grid-row:' + (rows + 1) + ";grid-column:" + (c + 2) + '">' + esc(x) + "</span>"; }).join("");
      out += '<div class="dg-matrix"><span class="dg-yk">' + esc(m.yLabel) + '</span><div class="dg-grid" style="--rows:' + rows + ";--cols:" + cols + '">' + cells + "</div>" +
        '<span class="dg-xk">' + esc(m.xLabel) + "</span></div>";
    }
    if (d.persona) out += personaHtml(d.persona);
    if (d.journey) out += journeyHtml(d.journey);
    return '<div class="dg rise' + (d.compact ? " dg-compact" : "") + '"' + (d.journey ? "" : ' role="img"') + ' aria-label="' + esc(d.alt || "") + '">' + out + "</div>";
  }

  /* persona: a profile beside the persona's needs, keyed to the features that answer them */
  function personaHtml(pe) {
    var pr = pe.profile || {};
    return '<div class="dg-persona">' +
      '<div class="dg-prof">' +
        '<p class="dg-pname">' + esc(pr.name) + "</p>" +
        '<p class="dg-pfacts">' + (pr.facts || []).map(esc).join('<span aria-hidden="true"> · </span>') + "</p>" +
        (pr.bio ? '<p class="dg-text">' + esc(pr.bio) + "</p>" : "") +
        (pr.quote ? '<blockquote class="dg-quote">\u201c' + esc(pr.quote) + "\u201d</blockquote>" : "") +
      "</div>" +
      '<div class="dg-pmain">' +
        '<div class="dg-legend">' + (pe.featuresLabel ? '<span class="dg-legend-k">' + esc(pe.featuresLabel) + "</span>" : "") +
          pe.features.map(function (t) { return '<span class="dg-tag"' + kAttr([t.k]) + ">" + esc(t.label) + "</span>"; }).join("") + "</div>" +
        '<div class="dg-pgroups">' + pe.groups.map(function (gr) {
          return '<div class="dg-group"><p class="dg-colk">' + esc(gr.label) + "</p>" +
            gr.items.map(function (it) { return '<span class="dg-item' + (it.k ? "" : " is-plain") + '"' + kAttr(it.k) + ">" + esc(it.label) + "</span>"; }).join("") + "</div>";
        }).join("") + "</div>" +
      "</div></div>";
  }

  /* journey: tabs for each person, five steps, a cognitive-load line, and the chosen step's detail */
  function journeyHtml(j) {
    var LV = { Low: 78, Moderate: 48, High: 18 };
    return '<div class="dg-journey" data-journey>' +
      '<div class="dg-jtabs" role="tablist">' + j.people.map(function (pp, i) {
        return '<button type="button" role="tab" class="dg-jtab' + (i ? "" : " is-on") + '" aria-selected="' + (i ? "false" : "true") + '" data-jtab="' + i + '">' + esc(pp.label) + "</button>";
      }).join("") + "</div>" +
      j.people.map(function (pp, i) {
        var n = pp.steps.length, xs = pp.steps.map(function (s, k) { return (k + 0.5) * (1000 / n); });
        var ys = pp.steps.map(function (s) { return LV[s.load] || 50; });
        var path = "M" + xs[0] + "," + ys[0];
        for (var k = 1; k < n; k++) { var mx = (xs[k - 1] + xs[k]) / 2; path += " C" + mx + "," + ys[k - 1] + " " + mx + "," + ys[k] + " " + xs[k] + "," + ys[k]; }
        return '<div class="dg-jpanel' + (i ? "" : " is-on") + '" data-jpanel="' + i + '"' + (i ? " hidden" : "") + ">" +
          (pp.intro ? '<p class="dg-jintro">' + esc(pp.intro) + "</p>" : "") +
          '<div class="dg-jsteps" style="--n:' + n + '">' + pp.steps.map(function (s, k) {
            return '<button type="button" class="dg-jstep' + (k ? "" : " is-on") + '" data-jstep="' + k + '">' +
              '<span class="dg-jphase">' + esc(s.phase || "") + "</span>" +
              '<span class="dg-jn">Step ' + (k + 1) + "</span>" +
              '<span class="dg-jtitle">' + esc(s.title) + "</span></button>";
          }).join("") + "</div>" +
          '<div class="dg-jchart"><span class="dg-jk">Cognitive load</span>' +
            '<svg viewBox="0 0 1000 96" preserveAspectRatio="none" aria-hidden="true">' +
              '<line x1="0" x2="1000" y1="18" y2="18" class="dg-jgrid"/><line x1="0" x2="1000" y1="48" y2="48" class="dg-jgrid"/><line x1="0" x2="1000" y1="78" y2="78" class="dg-jgrid"/>' +
              '<path d="' + path + '" class="dg-jline" vector-effect="non-scaling-stroke"/></svg>' +
            pp.steps.map(function (s, k) {
              return '<span class="dg-jdot' + (k ? "" : " is-on") + '" data-jdot="' + k + '" style="left:' + (xs[k] / 10) + "%;top:" + (ys[k] / 96 * 100) + '%"><span>' + esc(s.load) + "</span></span>";
            }).join("") +
          "</div>" +
          pp.steps.map(function (s, k) {
            return '<div class="dg-jdetail' + (k ? "" : " is-on") + '" data-jdetail="' + k + '"' + (k ? " hidden" : "") + ">" +
              '<div><p class="dg-colk">What happens</p><p class="dg-text">' + esc(s.action) + "</p></div>" +
              '<div><p class="dg-colk">Load and emotions</p><p class="dg-text"><strong>' + esc(s.load) + " load.</strong> " + esc(s.loadText || "") + "</p>" +
                '<p class="dg-text"><strong>Feels:</strong> ' + esc(s.emotions) + "</p></div>" +
              '<div><p class="dg-colk">Opportunities</p><ul class="dg-opps">' + (s.opps || []).map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul></div>" +
            "</div>";
          }).join("") +
        "</div>";
      }).join("") + "</div>";
  }
  function mediaHtml(f) {
    if (f.diagram) return diagramHtml(f.diagram);
    if (f.slides) return f.width
      ? '<div style="width:' + esc(f.width) + ';margin-left:auto">' + carousel(f) + "</div>" : carousel(f);
    if (f.stack) {
      return '<div class="dk-stack rise"' + (f.width ? ' style="width:' + esc(f.width) + ';margin-left:auto"' : "") + ">" +
        f.stack.map(function (it) {
          return '<img class="dk-zoom" src="assets/img/' + esc(it.src) + '" alt="' + esc(it.alt || "") + '" loading="lazy">';
        }).join("") + "</div>";
    }
    return '<div class="dk-figframe' + (f.clear ? " is-clear" : "") + ' rise"' +
      (f.width ? ' style="width:' + esc(f.width) + ';margin-left:auto"' : "") + ">" + (f.video
      ? '<video src="assets/img/' + esc(f.video) + '"' + (f.poster ? ' poster="assets/img/' + esc(f.poster) + '"' : "") +
        ' autoplay muted loop playsinline preload="metadata" aria-label="' + esc(f.alt || "") + '"></video>'
      : '<img src="assets/img/' + esc(f.src) + '" alt="' + esc(f.alt || "") + '" loading="lazy">') + "</div>";
  }

  function figure(f) {
    if (!f) return "";
    if (f.duo) {
      return '<figure class="dk-row dk-fig"><div class="dk-col dk-wide">' +
          '<div class="dk-duo rise">' + f.duo.map(mediaHtml).join("") + "</div>" +
          (f.caption ? '<figcaption class="dk-cap rise">' + esc(f.caption) + "</figcaption>" : "") +
        "</div></figure>";
    }
    if (f.slides) {
      return '<figure class="dk-row dk-fig"><div class="dk-col dk-wide rise">' + carousel(f) +
          (f.caption ? '<figcaption class="dk-cap">' + esc(f.caption) + "</figcaption>" : "") +
        "</div></figure>";
    }
    if (f.diagram) {
      return '<figure class="dk-row dk-fig"><div class="dk-col dk-wide">' + diagramHtml(f.diagram) +
          (f.caption ? '<figcaption class="dk-cap rise">' + esc(f.caption) + "</figcaption>" : "") +
        "</div></figure>";
    }
    var side = f.side || "wide";
    var col = side === "wide" ? "dk-wide" : "dk-" + side;
    var media = f.video
      ? '<video src="assets/img/' + esc(f.video) + '"' + (f.poster ? ' poster="assets/img/' + esc(f.poster) + '"' : "") +
        ' autoplay muted loop playsinline preload="metadata" aria-label="' + esc(f.alt || "") + '"></video>'
      : '<img src="assets/img/' + esc(f.src) + '" alt="' + esc(f.alt || "") + '" loading="lazy"' +
        ' onerror="this.closest(\'.dk-fig\').remove()">';
    return '<figure class="dk-row dk-fig"><div class="dk-col ' + col + '">' +
        '<div class="dk-figframe rise">' + media + "</div>" +
        (f.caption ? '<figcaption class="dk-cap rise">' + esc(f.caption) + "</figcaption>" : "") +
      "</div></figure>";
  }

  /* one numbered step of the process. A figure with  beside: true  sits in
     the other column, one with  below: true  sits under the step's text in
     its own column, and any other figure follows the step at full width. */
  function step(st, i) {
    var side = st.side || (i % 2 ? "r" : "l");
    var other = side === "l" ? "r" : "l";
    var id = st.note ? "dk-note-" + (++noteCount) : "";
    var f = st.figure;
    var beside = f && f.beside
      ? '<div class="dk-col dk-' + other + ' dk-beside">' + mediaHtml(f) +
          (f.caption ? '<p class="dk-cap rise">' + esc(f.caption) + "</p>" : "") + "</div>"
      : "";
    return '<section class="dk-row dk-step" aria-labelledby="dk-s-' + i + '">' +
        '<div class="dk-col dk-' + side + '">' +
          '<p class="dk-step-n rise">' + esc(st.n) + "</p>" +
          '<h3 class="dk-step-h rise" id="dk-s-' + i + '">' + esc(st.title) + "</h3>" +
          '<div class="sh-text dk-body rise">' + paras(st.body, st.note, id) + "</div>" +
          (f && f.below ? '<div class="dk-below">' + mediaHtml(f) +
            (f.caption ? '<p class="dk-cap rise">' + esc(f.caption) + "</p>" : "") + "</div>" : "") +
        "</div>" + beside +
      "</section>" + (f && !f.beside && !f.below ? figure(f) : "");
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
        '" loading="lazy" onerror="this.closest(\'.dk-photo\').remove()">' +
        (p.photo.credit ? '<a class="dk-credit" href="' + esc(p.photo.creditUrl || "#") + '" target="_blank" rel="noopener">' + esc(p.photo.credit) + "</a>" : "") +
        "</div>" +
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
    (p.steps || []).map(step).join("") +
    section(p.design, "l", { key: "design" }) +
    section(p.results, "l", { key: "results" }) +
    section(p.setsUp, "l", { key: "sets" }) +
    reflection +
  "</div>";
  document.querySelector(".board").classList.add("is-dark");

  /* tooltips: keep them on screen, and let a tap open one on touch screens */
  host.querySelectorAll(".dk-tipterm").forEach(function (term) {
    var tip = term.querySelector(".dk-tip");
    function place() {
      tip.style.left = ""; term.classList.remove("tip-below");
      var r = tip.getBoundingClientRect();
      if (r.right > window.innerWidth - 16) tip.style.left = (window.innerWidth - 16 - r.right) + "px";
      if (r.top < 70) term.classList.add("tip-below");
    }
    term.addEventListener("mouseenter", place);
    term.addEventListener("focus", place);
    term.addEventListener("click", function (e) { e.stopPropagation(); place(); term.classList.toggle("is-open"); });
  });
  document.addEventListener("click", function () {
    host.querySelectorAll(".dk-tipterm.is-open").forEach(function (t) { t.classList.remove("is-open"); });
  });

  /* a full-screen view of a carousel: arrows, keys, swipes; Esc or the backdrop closes it */
  var box = null;
  function openBox(imgs, start, sync) {
    if (!box) {
      box = document.createElement("div");
      box.className = "dk-box";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.setAttribute("aria-label", "Slide viewer");
      box.innerHTML = '<img class="dk-box-img" alt="">' +
        '<button type="button" class="dk-box-btn dk-box-prev" aria-label="Previous slide">&#8249;</button>' +
        '<button type="button" class="dk-box-btn dk-box-next" aria-label="Next slide">&#8250;</button>' +
        '<button type="button" class="dk-box-close" aria-label="Close">&times;</button>' +
        '<p class="dk-box-count"></p>';
      document.body.appendChild(box);
    }
    var list = Array.prototype.slice.call(imgs), at = start;
    var im = box.querySelector(".dk-box-img"), count = box.querySelector(".dk-box-count");
    function show(i) {
      at = (i + list.length) % list.length;
      im.src = list[at].src; im.alt = list[at].alt;
      count.textContent = (at + 1) + " / " + list.length;
      sync(at);
    }
    function close() {
      box.classList.remove("is-open");
      document.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
    }
    function key(e) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(at + 1);
      if (e.key === "ArrowLeft") show(at - 1);
    }
    box.onclick = function (e) { if (e.target === box) close(); };
    box.querySelector(".dk-box-prev").onclick = function () { show(at - 1); };
    box.querySelector(".dk-box-next").onclick = function () { show(at + 1); };
    box.querySelector(".dk-box-close").onclick = close;
    var x0 = null;
    box.ontouchstart = function (e) { x0 = e.touches[0].clientX; };
    box.ontouchend = function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1));
    };
    show(start);
    document.addEventListener("keydown", key);
    document.documentElement.style.overflow = "hidden";
    box.classList.add("is-open");
    box.querySelector(".dk-box-close").focus();
  }

  /* carousels: tabs, arrows, a click on the image, arrow keys and swipes */
  host.querySelectorAll("[data-car]").forEach(function (car) {
    var tabs = car.querySelectorAll(".dk-car-tab"), imgs = car.querySelectorAll(".dk-car-img"), at = 0;
    imgs.forEach(function (im, k) { if (im.classList.contains("is-on")) at = k; });
    function go(i) {
      at = (i + imgs.length) % imgs.length;
      imgs.forEach(function (im, k) { im.classList.toggle("is-on", k === at); });
      tabs.forEach(function (tb, k) { tb.classList.toggle("is-on", k === at); tb.setAttribute("aria-selected", k === at ? "true" : "false"); });
    }
    tabs.forEach(function (tb, k) { tb.addEventListener("click", function () { go(k); }); });
    car.querySelector(".dk-car-prev").addEventListener("click", function (e) { e.stopPropagation(); go(at - 1); });
    car.querySelector(".dk-car-next").addEventListener("click", function (e) { e.stopPropagation(); go(at + 1); });
    var stage = car.querySelector(".dk-car-stage"), x0 = null;
    stage.addEventListener("click", function () {
      if (car.hasAttribute("data-zoom")) openBox(imgs, at, go); else go(at + 1);
    });
    stage.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(at + (dx < 0 ? 1 : -1));
    });
    car.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") go(at + 1);
      if (e.key === "ArrowLeft") go(at - 1);
    });
  });

  /* people who ask for less motion get the video paused, with controls */
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    host.querySelectorAll(".dk-fig video").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); v.controls = true; });
  }

  NZ.boot({ current: "work.html", accent: "research" });
  NZ.observeAll();

  /* diagrams: hovering or focusing an element lights everything that shares a key with it */
  host.querySelectorAll(".dg").forEach(function (dg) {
    var els = dg.querySelectorAll("[data-k]");
    function light(el, on) {
      var keys = on ? el.getAttribute("data-k").split(" ") : [];
      dg.classList.toggle("is-hl", on);
      els.forEach(function (x) {
        var hit = on && x.getAttribute("data-k").split(" ").some(function (k) { return keys.indexOf(k) > -1; });
        x.classList.toggle("is-on", hit);
      });
    }
    els.forEach(function (el) {
      el.addEventListener("mouseenter", function () { light(el, true); });
      el.addEventListener("mouseleave", function () { light(el, false); });
      el.addEventListener("focus", function () { light(el, true); });
      el.addEventListener("blur", function () { light(el, false); });
    });
  });

  /* journey diagrams: tabs switch the person, hovering or choosing a step shows its detail */
  host.querySelectorAll("[data-journey]").forEach(function (jr) {
    jr.querySelectorAll("[data-jtab]").forEach(function (tb) {
      tb.addEventListener("click", function () {
        var i = tb.getAttribute("data-jtab");
        jr.querySelectorAll("[data-jtab]").forEach(function (x) { var on = x === tb; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on ? "true" : "false"); });
        jr.querySelectorAll("[data-jpanel]").forEach(function (p) { var on = p.getAttribute("data-jpanel") === i; p.classList.toggle("is-on", on); p.hidden = !on; });
      });
    });
    jr.querySelectorAll("[data-jpanel]").forEach(function (panel) {
      function pick(k) {
        ["jstep", "jdot", "jdetail"].forEach(function (a) {
          panel.querySelectorAll("[data-" + a + "]").forEach(function (x) {
            var on = x.getAttribute("data-" + a) === k; x.classList.toggle("is-on", on);
            if (a === "jdetail") x.hidden = !on;
          });
        });
      }
      panel.querySelectorAll("[data-jstep], [data-jdot]").forEach(function (el) {
        var k = el.getAttribute("data-jstep") || el.getAttribute("data-jdot");
        el.addEventListener("mouseenter", function () { pick(k); });
        el.addEventListener("focus", function () { pick(k); });
        el.addEventListener("click", function () { pick(k); });
      });
    });
  });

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
