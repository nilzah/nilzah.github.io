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
    html = html.replace(/\*([^*\s][^*]*?)\*/g, "<em>$1</em>");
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
      var lines = chunk.split("\n");
      if (!lines.every(function (l) { return /^- /.test(l); })) {
        var html = inline(chunk, used ? null : note, noteId);
        if (html.indexOf("dk-term") > -1) used = true;
        return "<p>" + html.replace(/\n/g, "<br>") + "</p>";
      }
      {
        return '<ul class="dk-list">' + lines.map(function (l) {
          var li = inline(l.slice(2), used ? null : note, noteId);
          if (li.indexOf("dk-term") > -1) used = true;
          return "<li>" + li + "</li>"; }).join("") + "</ul>";
      }
    }).join("");
  }

  function noteHtml(note, id, side) {
    return '<aside class="dk-note dk-note-' + side + ' rise" id="' + id + '" data-note="' + id + '">' +
      "<p><strong>" + esc(note.term) + "</strong>: " + esc(note.text) + "</p></aside>";
  }

  /* one section: heading and text in `side`, its note (if any) in the other column */
  /* optional spacing override from Figma: mt = margin-top in design units */
  function mt(v) { return typeof v === "number" ? ' style="--mt:' + v + '"' : ""; }

  /* key facts with a line icon: facts: [{ icon: "people" | "screen", text }] */
  var FACT_ICONS = {
    people: '<circle cx="20" cy="13" r="7"/><path d="M6 37c0-8 6.3-13 14-13s14 5 14 13z"/>',
    screen: '<rect x="3" y="6" width="34" height="28" rx="2"/><path d="M3 13h34"/><path d="M7 9.5h.01M10.5 9.5h.01M14 9.5h.01" stroke-width="2.4" stroke-linecap="round"/><path d="M10 20l5 3.5-5 3.5"/><path d="M19 27h2.5M24 27h2.5M29 27h2.5"/>'
  };
  function factsHtml(list, note, noteId) {
    return '<ul class="dk-facts rise">' + list.map(function (f) {
      return '<li class="dk-fact"><svg class="dk-fact-ic" viewBox="0 0 40 40" aria-hidden="true">' + (FACT_ICONS[f.icon] || "") + "</svg>" +
        '<span class="sh-text dk-body">' + inline(f.text, note, noteId) + "</span></li>";
    }).join("") + "</ul>";
  }

  function section(s, side, opts) {
    if (!s) return "";
    opts = opts || {};
    var id = s.note ? "dk-note-" + (++noteCount) : "";
    var other = side === "l" ? "r" : "l";
    var hid = "dk-h-" + (opts.key || side + noteCount);
    return '<section class="dk-row dk-' + (opts.key || "sec") + '"' + mt(s.mt) + ' aria-labelledby="' + hid + '">' +
      '<div class="dk-col dk-' + side + '">' +
        '<h2 class="sh-h dk-h rise" id="' + hid + '">' + esc(s.heading) + "</h2>" +
        (s.facts ? factsHtml(s.facts, s.note, id) : "") +
        '<div class="sh-text dk-body rise">' + paras(s.body, s.note, id) + "</div>" +
      "</div>" +
      (s.approaches ? approachesHtml(s.approaches) : "") +
      (s.after ? '<div class="dk-col dk-' + side + ' dk-after"><div class="sh-text dk-body rise">' + paras(s.after) + "</div></div>" : "") +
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


  /* polaroid photos, taped at the top, that straighten and lift on hover */
  function polaroids(list, credit, creditUrl) {
    return '<div class="dg-pols dg-pols-' + list.length + '">' + list.map(function (ph, i) {
      return '<figure class="dg-pol" style="--r:' + (ph.r != null ? ph.r : (i % 2 ? 5 : -4)) + 'deg"><span class="dg-tape" aria-hidden="true"></span>' +
        '<img src="assets/img/' + esc(ph.src) + '" alt="' + esc(ph.alt || "") + '" loading="lazy"></figure>';
    }).join("") + "</div>" +
    (credit ? '<a class="dk-credit dg-credit" href="' + esc(creditUrl || "#") + '" target="_blank" rel="noopener">' + esc(credit) + "</a>" : "");
  }
  /* persona: a scrapbook board (black-and-white photos on paper, handwritten notes
     around them), then the persona's needs keyed to the features that answer them */
  function personaHtml(pe) {
    var pr = pe.profile || {};
    var board = pr.board || {};
    var bp = (board.photos || []).map(function (p) {
      return '<figure class="pb-photo" style="left:' + p.x + "%;top:" + p.y + "%;width:" + p.w + "%;--r:" + (p.r || 0) + 'deg">' +
        '<img src="assets/img/' + esc(p.src) + '" alt="' + esc(p.alt || "") + '" loading="lazy">' +
        (p.credit ? '<a class="dk-credit" href="' + esc(p.creditUrl || "#") + '" target="_blank" rel="noopener">' + esc(p.credit) + "</a>" : "") + "</figure>";
    }).join("");
    var notes = (board.notes || []).map(function (n) {
      return '<p class="pb-note' + (n.cls ? " " + n.cls : "") + '" style="left:' + n.x + "%;top:" + n.y + "%;" + (n.w ? "width:" + n.w + "%;" : "") + "--r:" + (n.r || 0) + 'deg">' + esc(n.t) + "</p>";
    }).join("");
    var edges = (board.edges || []).map(function (e) { return '<span class="pb-edge ' + e.cls + '">' + esc(e.t) + "</span>"; }).join("");
    return '<div class="pb-paper" style="background-image:url(assets/img/' + esc(board.paper || "") + ')">' +
      '<div class="pb">' + edges + bp + notes + "</div>" +
      '<div class="dg-pmain pb-diagram">' +
        '<div class="dg-legend">' + (pe.featuresLabel ? '<span class="dg-legend-k">' + esc(pe.featuresLabel) + "</span>" : "") +
          pe.features.map(function (t) { return '<span class="dg-tag"' + kAttr([t.k]) + ">" + esc(t.label) + "</span>"; }).join("") + "</div>" +
        '<div class="dg-pgroups pb-groups">' + pe.groups.map(function (gr) {
          return '<div class="dg-group"><p class="dg-colk">' + esc(gr.label) + "</p>" +
            gr.items.map(function (it) { return '<span class="dg-item' + (it.k ? "" : " is-plain") + '"' + kAttr(it.k) + ">" + esc(it.label) + "</span>"; }).join("") + "</div>";
        }).join("") + "</div>" +
        (pe.caption ? '<p class="pb-cap">' + esc(pe.caption) + "</p>" : "") +
      "</div></div>";
  }

  /* journey: tabs for each person, five steps, a cognitive-load line, and the chosen step's detail */
  function journeyHtml(j) {
    var LV = { Low: 78, Moderate: 48, High: 18 };
    var LC = { Low: "#7fd1a0", Moderate: "#f2c46d", High: "#ef7f6b" };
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
          ((pp.intro || pp.photo) ? '<div class="dg-jhead">' + (pp.photo ? '<div class="dg-jphoto">' + polaroids([pp.photo], pp.photo.credit, pp.photo.creditUrl) + "</div>" : "") +
            (pp.intro ? '<p class="dg-jintro">' + esc(pp.intro) + "</p>" : "") + "</div>" : "") +
          '<div class="dg-jsteps" style="--n:' + n + '">' + pp.steps.map(function (s, k) {
            return '<button type="button" class="dg-jstep' + (k ? "" : " is-on") + '" data-jstep="' + k + '" style="--c:' + (LC[s.load] || "#fff") + '">' +
              '<span class="dg-jphase">' + esc(s.phase || "") + "</span>" +
              '<span class="dg-jn">Step ' + (k + 1) + "</span>" +
              '<span class="dg-jtitle">' + esc(s.title) + "</span></button>";
          }).join("") + "</div>" +
          '<div class="dg-jchart"><span class="dg-jk">Cognitive load</span>' +
            pp.steps.map(function (s, k) {
              return '<span class="dg-jband' + (k ? "" : " is-on") + '" data-jband="' + k + '" style="left:' + (k * 100 / n) + "%;width:" + (100 / n) + "%;--c:" + (LC[s.load] || "#fff") + '"></span>';
            }).join("") +
            '<svg viewBox="0 0 1000 96" preserveAspectRatio="none" aria-hidden="true">' +
              '<defs><linearGradient id="dg-jg-' + i + '" x1="0" x2="1000" y1="0" y2="0" gradientUnits="userSpaceOnUse">' +
                pp.steps.map(function (s, k) { return '<stop offset="' + ((k + 0.5) / n).toFixed(3) + '" stop-color="' + (LC[s.load] || "#fff") + '"/>'; }).join("") +
              "</linearGradient></defs>" +
              '<line x1="0" x2="1000" y1="18" y2="18" class="dg-jgrid"/><line x1="0" x2="1000" y1="48" y2="48" class="dg-jgrid"/><line x1="0" x2="1000" y1="78" y2="78" class="dg-jgrid"/>' +
              '<path d="' + path + '" class="dg-jline" stroke="url(#dg-jg-' + i + ')" vector-effect="non-scaling-stroke"/></svg>' +
            pp.steps.map(function (s, k) {
              return '<span class="dg-jdot' + (k ? "" : " is-on") + '" data-jdot="' + k + '" style="left:' + (xs[k] / 10) + "%;top:" + (ys[k] / 96 * 100) + "%;--c:" + (LC[s.load] || "#fff") + '"><span>' + esc(s.load) + "</span></span>";
            }).join("") +
          "</div>" +
          '<div class="dg-jdetails">' + pp.steps.map(function (s, k) {
            return '<div class="dg-jdetail' + (k ? "" : " is-on") + '" data-jdetail="' + k + '" style="--c:' + (LC[s.load] || "#fff") + '"' + (k ? ' aria-hidden="true"' : "") + ">" +
              '<div><p class="dg-colk">What happens</p><p class="dg-text">' + esc(s.action) + "</p></div>" +
              '<div><p class="dg-colk">Load and emotions</p><p class="dg-text"><strong>' + esc(s.load) + " load.</strong> " + esc(s.loadText || "") + "</p>" +
                '<p class="dg-text"><strong>Feels:</strong> ' + esc(s.emotions) + "</p></div>" +
              '<div><p class="dg-colk">Opportunities</p><ul class="dg-opps">' + (s.opps || []).map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul></div>" +
            "</div>";
          }).join("") + "</div>" +
        "</div>";
      }).join("") + "</div>";
  }

  /* three approaches as cards: an icon, a number, who it is for, its features,
     and an optional handwritten pick; a dashed bracket ties them to shared products */
  var AP_ICONS = {
    family: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="22" cy="20" r="7"/><circle cx="44" cy="26" r="5"/><path d="M10 50c0-8 5-14 12-14s12 6 12 14M36 50c0-6 3-11 8-11s8 5 8 11"/><path d="M50 8l2 4 4 .6-3 3 .8 4-3.8-2-3.8 2 .8-4-3-3 4-.6z"/></svg>',
    habit: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M50 30a18 18 0 1 1-6-13"/><path d="M45 8l-1 10 10-1"/><path d="M24 32l6 6 12-13"/></svg>',
    box: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 22l22-10 22 10v22L32 54 10 44z"/><path d="M10 22l22 10 22-10M32 32v22"/><path d="M21 17l22 10"/></svg>'
  };
  function approachesHtml(a) {
    return '<div class="dk-col dk-wide ap rise">' +
      '<div class="ap-cards">' + a.items.map(function (it, i) {
        return '<article class="ap-card' + (it.pick ? " is-pick" : "") + '">' +
          (it.pick ? '<span class="ap-pick">' + esc(it.pick) + "</span>" : "") +
          '<div class="ap-top"><span class="ap-icon">' + (AP_ICONS[it.icon] || "") + '</span><span class="ap-n">0' + (i + 1) + "</span></div>" +
          '<h3 class="ap-title">' + esc(it.title) + "</h3>" +
          '<p class="ap-for">' + esc(it.for) + "</p>" +
          '<ul class="ap-feats">' + it.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
        "</article>";
      }).join("") + "</div>" +
      (a.shared ? '<div class="ap-shared"><span class="ap-bracket" aria-hidden="true"></span><p>' + esc(a.shared) + "</p></div>" : "") +
    "</div>";
  }
  function mediaHtml(f) {
    if (f.diagram) return diagramHtml(f.diagram);
    if (f.pool) return poolHtml(f);
    if (f.art) return '<div class="dk-art dk-art-' + esc(f.art) + ' rise">' + ((window.NZ_ART || {})[f.art] || "") + "</div>";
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
      : '<img src="assets/img/' + esc(f.src) + '" alt="' + esc(f.alt || "") + '" loading="lazy">') +
      (f.credit ? '<a class="dk-credit" href="' + esc(f.creditUrl || "#") + '" target="_blank" rel="noopener">' + esc(f.credit) + "</a>" : "") + "</div>";
  }

  /* Oasis: the photo in an arch, like looking out at a pool, with a live water
     ripple (SVG turbulence) that swells under the pointer, and a handwritten note */
  function poolHtml(f) {
    var id = "dk-ripple-" + (++noteCount);
    return '<figure class="dk-pool rise">' +
      '<svg class="dk-pool-svg" aria-hidden="true" focusable="false"><filter id="' + id + '" x="0" y="0" width="100%" height="100%">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.008 0.03" numOctaves="2" seed="4" result="n">' +
          '<animate attributeName="baseFrequency" dur="14s" values="0.008 0.03;0.011 0.036;0.008 0.03" repeatCount="indefinite"/></feTurbulence>' +
        '<feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G"/></filter></svg>' +
      '<span class="dk-pool-ring" aria-hidden="true"></span>' +
      '<div class="dk-pool-arch"><img src="assets/img/' + esc(f.src) + '" alt="' + esc(f.alt || "") + '" style="filter:url(#' + id + ')" loading="lazy">' +
        (f.credit ? '<a class="dk-credit" href="' + esc(f.creditUrl || "#") + '" target="_blank" rel="noopener">' + esc(f.credit) + "</a>" : "") + "</div>" +
      (f.note ? '<figcaption class="dk-pool-note">' + esc(f.note) +
        '<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M8 8 C 40 8, 70 20, 96 52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M80 50 L97 54 L95 36" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></figcaption>' : "") +
      "</figure>";
  }

  /* the NUX landing hero, live: cards on a turning ring. Pointing at the ring stops it,
     and the card under the pointer lifts. Geometry is in the 1410 x 770 hero's units. */
  function arcHtml(arc) {
    var cards = arc.cards.map(function (src, i) {
      return '<span class="dk-arc-card" style="--a:' + (i * 360 / arc.cards.length) + 'deg"><img src="assets/img/' + esc(src) + '" alt="" draggable="false"></span>';
    }).join("");
    return '<div class="dk-arc" role="img" aria-label="' + esc(arc.alt || "") + '">' +
        '<img class="dk-arc-bg" src="assets/img/' + esc(arc.bg) + '" alt="" draggable="false">' +
        '<div class="dk-arc-cards"><div class="dk-arc-ring">' + cards + "</div></div>" +
        (arc.rail ? '<img class="dk-arc-rail" src="assets/img/' + esc(arc.rail) + '" alt="" draggable="false">' : "") +
      "</div>";
  }

  /* the sideways NUX phone on its own (used by the stage opening) */
  function phoneBox(ph, alt) {
    var screens = (ph.screens || []).map(function (sc) {
      return '<img src="assets/img/' + esc(sc.src) + '" alt="' + esc(sc.alt || "") + '" loading="lazy" draggable="false">';
    }).join("");
    return '<div class="dk-phone">' +
        '<div class="dk-phone-screen" tabindex="0" aria-label="' + esc(alt || "Scrollable prototype") + '">' +
          (ph.arc ? arcHtml(ph.arc) : "") + screens + "</div>" +
        '<i class="dk-phone-b b1"></i><i class="dk-phone-b b2"></i><i class="dk-phone-b b3"></i><i class="dk-phone-b b4"></i>' +
      "</div>";
  }

  function figure(f) {
    if (!f) return "";
    if (f.phone) {
      var ph = f.phone;
      var screens = (ph.screens || []).map(function (sc) {
        return '<img src="assets/img/' + esc(sc.src) + '" alt="' + esc(sc.alt || "") + '" loading="lazy" draggable="false">';
      }).join("");
      return '<figure class="dk-row dk-fig"><div class="dk-col dk-wide dk-phone-wrap">' +
          '<div class="dk-phone rise">' +
            '<div class="dk-phone-screen" tabindex="0" aria-label="' + esc(f.alt || "Scrollable prototype") + '">' +
              (ph.arc ? arcHtml(ph.arc) : ph.video ? '<video src="assets/img/' + esc(ph.video) + '"' + (ph.poster ? ' poster="assets/img/' + esc(ph.poster) + '"' : "") +
                ' autoplay muted loop playsinline preload="metadata"></video>' : "") +
              screens +
            "</div>" +
            '<i class="dk-phone-b b1"></i><i class="dk-phone-b b2"></i><i class="dk-phone-b b3"></i><i class="dk-phone-b b4"></i>' +
          "</div>" +
          (ph.cta ? '<p class="dk-phone-cta rise"><span class="dk-cta-t">' + String(ph.cta).split("\n").map(esc).join("<br>") + '</span>' +
            '<svg class="dk-cta-swash" viewBox="0 0 300 30" aria-hidden="true"><path d="M4 20 C 60 8, 150 6, 236 12 S 290 22, 252 24 C 220 26, 170 24, 150 22" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>' +
            '<svg class="dk-phone-arrow" viewBox="0 0 120 90" aria-hidden="true"><path d="M8 6 C 14 44, 46 74, 104 70" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M88 56 L106 70 L88 84" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>' + "</p>" : "") +
          (f.caption ? '<figcaption class="dk-cap rise">' + esc(f.caption) + "</figcaption>" : "") +
        "</div></figure>";
    }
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
    return '<figure class="dk-row dk-fig"' + mt(f.mt) + '><div class="dk-col ' + col + '">' +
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
    return '<section class="dk-row dk-step' + (st.split ? ' dk-split' : '') + '"' + mt(st.mt) + ' aria-labelledby="dk-s-' + i + '">' +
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

  /* ---------- stage hero (try-out, 12 Dec): the project's photo, its animated
     graphic over it, the short name very large, and rows of words that slide
     sideways as you scroll ---------- */
  if (p.stage) {
    var sg = p.stage;
    /* preview switch: ?look=textures shows the texture field instead of the drifting words */
    var look = (new URLSearchParams(location.search).get("look")) || sg.look || "words";
    /* scattered letters: each word is spread out over a line, letters at uneven gaps,
       some smeared as if moving. Lines drift sideways and scrolling pushes them. */
    var seed = 7; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var lines = (sg.words || []).map(function (ln, i) {
      var x = ln.x, spans = "";
      ln.text.split("").forEach(function (ch) {
        if (ch === " ") { x += 30 + rnd() * 60; return; }
        var smear = rnd() < 0.28 ? " is-smear" : "";
        spans += '<span class="stg-l' + smear + '" style="left:calc(' + x.toFixed(0) + ' * var(--u))">' + esc(ch) + "</span>";
        x += ln.tight ? 22 : 30 + rnd() * 70;
      });
      return '<div class="stg-line" data-dir="' + (i % 2 ? 1 : -1) + '" data-sp="' + (ln.sp || 1) + '" style="top:calc(' + ln.y + ' * var(--u))">' + spans + "</div>";
    }).join("");
    hero =
      '<header class="dk-stage">' +
        '<nav class="sh-crumb sh-in stg-crumb" aria-label="Breadcrumb">' +
          '<a href="index.html">Home</a>' + CHEV + '<a href="work.html">Projects</a>' + CHEV +
          '<span aria-current="page">' + esc(p.title) + "</span></nav>" +
        (sg.phone && look === "textures" ? "" : '<div class="stg-field" aria-hidden="true">' + lines + "</div>") +
        (sg.phone && p.summary && p.summary.figure && p.summary.figure.phone
          ? '<div class="stg-set stg-set-hold look-' + look + '">' +
              (look === "textures" ? '<div class="nh-texwrap">' + ((window.NZ_ART || {}).nuxTex || "") + "</div>" : "") +
              '<div class="nh-texwrap nh-iconwrap">' + ((window.NZ_ART || {}).nuxIcons || "") + "</div>" +
              '<div class="stg-phone3 sh-in" style="--d:.2s">' + phoneBox(p.summary.figure.phone, p.summary.figure.alt) +
                '<div class="nh-handswrap">' + ((window.NZ_ART || {}).nuxHands || "") + "</div>" +
                '<h1 class="stg-name"><sup>&deg;</sup>' + esc(sg.name || p.title) + "</h1>" +
                (sg.cta ? '<p class="stg-cta">' + String(sg.cta).split("\n").map(esc).join("<br>") + "</p>" : "") + (sg.cta && sg.phone ? '<svg class="stg-cta-arrow" viewBox="0 0 260 160" aria-hidden="true"><path class="stg-arrow-line" d="M23 19 C 28 96, 112 140, 238 131" /><path d="M219 114 L240 131 L216 146" /></svg>' : "") +
                '<p class="stg-cap">' + esc(sg.caption || "").replace(/\n/g, "<br>") + "</p>" +
              "</div>" +
            "</div>"
          :
        '<div class="stg-set">' +
          '<div class="stg-tile sh-in" style="--d:.15s">' +
            (sg.art ? '<div class="dk-art stg-art rise">' + ((window.NZ_ART || {})[sg.art] || "") + "</div>" : "") +
            '<p class="stg-cap">' + esc(sg.caption || "").replace(/\n/g, "<br>") + "</p>" +
          "</div>" +
          '<figure class="stg-photo sh-in" style="--d:.3s"><img src="assets/img/' + esc(sg.photo) + '" alt="' + esc(sg.photoAlt || "") + '">' +
            (sg.credit ? '<a class="dk-credit" href="' + esc(sg.creditUrl || "#") + '" target="_blank" rel="noopener">' + esc(sg.credit) + "</a>" : "") + "</figure>" +
          '<h1 class="stg-name sh-in" style="--d:.45s"><sup>&deg;</sup>' + esc(sg.name || p.title) + "</h1>" +
        "</div>") +
        '<p class="stg-sub sh-in" style="--d:.55s">' + esc(p.heroSubtitle || p.subtitle) + "</p>" +
      "</header>";
  }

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
    section(p.stage && p.stage.phone && p.summary && p.summary.figure && p.summary.figure.phone
      ? Object.assign({}, p.summary, { figure: null }) : p.summary, "r", { key: "summary" }) +
    section(p.problem, "l", { key: "problem", rule: true }) +
    photo +
    section(p.study, p.study && p.study.side || "r", { key: "study" }) +
    (p.steps || []).map(step).join("") +
    section(p.design, "l", { key: "design" }) +
    section(p.results, "l", { key: "results" }) +
    section(p.setsUp, "l", { key: "sets" }) +
    reflection +
  "</div>";
  document.querySelector(".board").classList.add("is-dark");

  /* stage letters: a slow drift, plus a push from scrolling, each line its own way */
  var stLines = host.querySelectorAll(".stg-line");
  if (stLines.length) {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var t0 = performance.now();
    (function tick(now) {
      var y = window.scrollY || 0, t = (now - t0) / 1000, W = window.innerWidth;
      stLines.forEach(function (ln, i) {
        var dir = +ln.getAttribute("data-dir"), sp = +ln.getAttribute("data-sp");
        var x = (reduce ? 0 : Math.sin(t * 0.3 * sp + i) * 40) + y * (0.6 + 0.25 * sp);
        ln.style.transform = "translate3d(" + (dir * x) + "px,0,0)";
      });
      requestAnimationFrame(tick);
    })(t0);
  }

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

  /* the live arc: a tap stops or restarts it on touch screens */
  host.querySelectorAll(".dk-arc").forEach(function (arc) {
    arc.addEventListener("click", function () { arc.classList.toggle("is-held"); });
    function fit() { arc.style.setProperty("--k", (arc.clientWidth / 1410) + "px"); }
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(arc); else window.addEventListener("resize", fit);
  });

  /* the phone mockup: the hint fades once someone has scrolled inside it */
  host.querySelectorAll(".dk-phone-screen").forEach(function (sc) {
    sc.addEventListener("scroll", function () {
      if (sc.scrollTop > 40) sc.parentNode.classList.add("is-scrolled");
    }, { passive: true });
  });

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

  NZ.boot({ current: "work.html", accent: "research", themes: p.theme !== "dark" });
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
        ["jstep", "jdot", "jband", "jdetail"].forEach(function (a) {
          panel.querySelectorAll("[data-" + a + "]").forEach(function (x) {
            var on = x.getAttribute("data-" + a) === k; x.classList.toggle("is-on", on);
            if (a === "jdetail") x.setAttribute("aria-hidden", on ? "false" : "true");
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
