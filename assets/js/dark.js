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
    /* [text](https://...) = an outside link, opens in a new tab (client sites, 15 Dec) */
    html = html.replace(/\[([^\]]+)\]\((https?:[^)\s]+|demo\/[^)\s]+)\)/g,
      '<a class="sh-link" href="$2" target="_blank" rel="noopener">$1</a>');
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
    (s.figure && s.figure.beside ? "" : figure(s.figure)) +
    (s.flips ? flipsHtml(s.flips) : "");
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
  /* handwritten navigation hint (cobalt Gochi Hand + pink drawn arrow), like the other pages.
     dir: "down" (arrow curls down to the figure) | "left" */
  function hintHtml(text, dir) {
    if (!text) return "";
    var arrow = dir === "left"
      ? '<svg viewBox="0 0 90 50" aria-hidden="true"><path d="M84 30 C 60 40, 30 36, 10 22"/><path d="M22 10 L8 21 L24 30"/></svg>'
      : '<svg viewBox="0 0 70 80" aria-hidden="true"><path d="M60 6 C 30 10, 12 34, 18 70"/><path d="M6 56 L18 72 L30 58"/></svg>';
    return '<p class="dk-hint dk-hint-' + (dir || "down") + ' rise">' + (dir === "left" ? arrow : "") + "<span>" + esc(text) + "</span>" + (dir === "left" ? "" : arrow) + "</p>";
  }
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
    /* ladder (AKID): one rung per project, each set higher, so the role visibly grows.
       ladder: { items: [{ k, n, title, sub, role, did: [] }] } */
    if (d.ladder) {
      var nL = d.ladder.items.length;
      out += '<div class="dg-ladder" style="--n:' + nL + '">' + d.ladder.items.map(function (it, i) {
        return '<div class="dg-rung" style="--lv:' + i + ';--up:' + (nL - 1 - i) + '"' + kAttr([it.k]) + ">" +
          '<span class="dg-rung-n">' + esc(it.n) + "</span>" +
          '<p class="dg-title">' + esc(it.title) + "</p>" +
          (it.sub ? '<p class="dg-text">' + esc(it.sub) + "</p>" : "") +
          '<p class="dg-rung-role">' + esc(it.role) + "</p>" +
          '<div class="dg-rung-did">' + (it.did || []).map(function (x) { return '<span class="dg-pill">' + esc(x) + "</span>"; }).join("") + "</div>" +
          "</div>";
      }).join("") + "</div>";
    }
    /* metro (AKID): the project path as a transit map. Each of her projects is a coloured line that
       only runs between the stations she worked on. metro: { stations: [{ title, text }],
       lines: [{ k, label, color, from, to, dash }] } ; hover a line, its legend, or a station. */
    if (d.metro) {
      var ms = d.metro.stations, ml = d.metro.lines, nS = ms.length, MW = 1000, gap = 15;
      var sx = function (i) { return (i + 0.5) * MW / nS; };
      var y0 = 46, MH = y0 * 2 + gap * (ml.length - 1);
      var svg = '<svg class="dg-metro-svg" viewBox="0 0 ' + MW + " " + MH + '" preserveAspectRatio="none" aria-hidden="true">' +
        '<line x1="' + (sx(0) - 40) + '" y1="' + (MH / 2) + '" x2="' + (sx(nS - 1) + 40) + '" y2="' + (MH / 2) + '" class="dg-metro-track"/>' +
        ml.map(function (l, j) {
          var y = y0 + j * gap;
          return '<line class="dg-metro-line" data-k="' + esc(l.k) + '" x1="' + sx(l.from) + '" y1="' + y + '" x2="' + sx(l.to) + '" y2="' + y +
            '" stroke="' + esc(l.color) + '"' + (l.dash ? ' stroke-dasharray="2 14"' : "") + "/>";
        }).join("") +
        "</svg>";
      var stops = ms.map(function (st, i) {
        var ks = ml.filter(function (l) { return i >= l.from && i <= l.to; }).map(function (l) { return l.k; });
        return '<div class="dg-stop"' + kAttr(ks.length ? ks : ["none" + i]) + ' style="--i:' + i + '">' +
          '<span class="dg-stop-pin" aria-hidden="true"></span>' +
          '<p class="dg-stop-n">' + (i < 9 ? "0" : "") + (i + 1) + "</p>" +
          '<p class="dg-title">' + esc(st.title) + "</p>" +
          (st.text ? '<p class="dg-text">' + esc(st.text) + "</p>" : "") + "</div>";
      }).join("");
      out += '<div class="dg-metro" style="--n:' + nS + ";--mh:" + MH + '">' +
        '<div class="dg-metro-legend">' + ml.map(function (l) {
          return '<span class="dg-mkey"' + kAttr([l.k]) + '><i style="background:' + esc(l.color) + '"></i>' + esc(l.label) + "</span>";
        }).join("") + "</div>" +
        '<div class="dg-metro-map">' + svg + '<div class="dg-stops">' + stops + "</div></div></div>";
    }
    /* rings (AKID): her scope widening project by project, as concentric rings; hover a ring for its card.
       rings: { items: [{ k, n, title, sector, role, with, text }] } (inner first); the last is shown by default */
    if (d.rings) {
      var ri = d.rings.items, RC = 210, R0 = 72, RS = (RC - 8 - R0) / Math.max(1, ri.length - 1);
      var circles = ri.map(function (it, i) { return { it: it, r: R0 + i * RS }; }).reverse().map(function (c, j) {
        var i = ri.length - 1 - j;
        return '<g class="dg-ring" data-k="' + esc(c.it.k) + '" tabindex="0" style="--i:' + i + '">' +
          '<circle cx="' + RC + '" cy="' + RC + '" r="' + c.r.toFixed(1) + '"/>' +
          '<text x="' + RC + '" y="' + (RC - c.r + 26).toFixed(1) + '" text-anchor="middle">' + esc(c.it.n) + "</text></g>";
      }).join("");
      var dot = '<circle class="dg-ring-me" cx="' + RC + '" cy="' + RC + '" r="9"/><text class="dg-ring-me-t" x="' + RC + '" y="' + (RC + 34) + '" text-anchor="middle">me</text>';
      out += '<div class="dg-rings">' +
        '<svg class="dg-rings-svg" viewBox="0 0 ' + RC * 2 + " " + RC * 2 + '" aria-hidden="true">' + circles + dot + "</svg>" +
        '<div class="dg-rinfos">' + ri.map(function (it, i) {
          return '<div class="dg-rinfo' + (i === ri.length - 1 ? " is-def" : "") + '" data-k="' + esc(it.k) + '">' +
            '<p class="dg-rinfo-n">' + esc(it.n) + "</p>" +
            '<p class="dg-title">' + esc(it.title) + "</p>" +
            '<p class="dg-rinfo-sec">' + esc(it.sector) + "</p>" +
            '<p class="dg-rinfo-role">' + esc(it.role) + "</p>" +
            (it.with ? '<p class="dg-rinfo-with"><span>Worked with</span> ' + esc(it.with) + "</p>" : "") +
            (it.text ? '<p class="dg-text dg-rinfo-t">' + esc(it.text) + "</p>" : "") + "</div>";
        }).join("") +
        (d.rings.hint ? '<div class="dg-rinfo-hint">' + hintHtml(d.rings.hint, "left") + "</div>" : "") + "</div></div>";
    }
    /* eras (AKID): past, present, future as a bold timeline on a tinted panel, with line icons.
       eras: { items: [{ k, label, title, text, icon: "column" | "lens" | "sprout" }] } */
    if (d.eras) {
      var ICON = {
        column: '<path d="M8 50 H56 M12 44 H52 M14 44 V20 M24 44 V20 M34 44 V20 M44 44 V20 M50 44 V20 M10 20 H54 L32 8 Z"/>',
        lens: '<circle cx="27" cy="27" r="16"/><path d="M39 39 L54 54"/><path d="M19 27 a8 8 0 0 1 8 -8"/>',
        sprout: '<path d="M32 56 V28"/><path d="M32 36 C 18 36 12 26 12 16 C 24 16 32 22 32 36"/><path d="M32 30 C 44 30 52 22 52 10 C 40 10 32 16 32 30"/><path d="M20 56 H44"/>'
      };
      var ne = d.eras.items.length;
      out += '<div class="dg-eras" style="--n:' + ne + '">' +
        '<div class="dg-eras-track" aria-hidden="true">' +
          '<span class="er-base"></span><span class="er-fwd"></span><span class="er-back"></span>' +
          '<span class="er-head er-head-r"></span><span class="er-head er-head-l"></span>' +
          '<span class="er-tag er-tag-sus">' + esc(d.eras.sustainable || "sustainable") + "</span>" +
          '<span class="er-tag er-tag-reg">' + esc(d.eras.regenerative || "regenerative") + "</span>" +
        "</div>" +
        '<div class="dg-eras-row">' + d.eras.items.map(function (it, i) {
          return '<div class="dg-era" style="--i:' + i + '"' + kAttr([it.k]) + ">" +
            '<span class="dg-era-dot" aria-hidden="true"></span>' +
            '<svg class="dg-era-ic" viewBox="0 0 64 64" aria-hidden="true">' + (ICON[it.icon] || "") + "</svg>" +
            '<p class="dg-era-label">' + esc(it.label) + "</p>" +
            '<p class="dg-title">' + esc(it.title) + "</p>" +
            '<p class="dg-text">' + esc(it.text) + "</p></div>";
        }).join("") + "</div></div>";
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
  /* a row of app screens in rounded windows. Pointing at one lifts it, dims
     the others and scrolls the full screen through its window. */
  function screensHtml(f) {
    return '<div class="dk-screens rise" style="--n:' + f.screens.length + '">' + f.screens.map(function (sc) {
      return '<figure class="dk-scr"><div class="dk-scr-win"><img src="assets/img/' + esc(sc.src) + '" alt="' + esc(sc.alt || "") + '" loading="lazy" draggable="false"></div>' +
        (sc.label ? '<figcaption class="dk-scr-label">' + esc(sc.label) + "</figcaption>" : "") + "</figure>";
    }).join("") + "</div>";
  }
  /* ---------- devices (MRreserve, 14 Dec): every image sits in a phone or a laptop ---------- */
  /* phones: [{ label, screens: [{ src, tab, alt }] }]. Each phone scrolls inside; with several
     screens, tabs under it switch the screen. */
  function phonesHtml(f) {
    var note = f.note ? '<p class="dk-lap-note is-left dk-ph-note"><span>' + String(f.note).split("\n").map(esc).join("<br>") + "</span>" +
      '<svg viewBox="0 0 110 60" aria-hidden="true"><path d="M6 10 C 40 6, 76 18, 100 44"/><path d="M84 44 L101 46 L100 28"/></svg></p>' : "";
    return '<div class="dk-phones rise" style="--n:' + f.phones.length + '">' + note + f.phones.map(function (ph, k) {
      var tabs = ph.screens.length > 1
        ? '<div class="dk-ph-tabs" role="tablist">' + ph.screens.map(function (sc, j) {
            return '<button type="button" class="dk-ph-tab' + (j ? "" : " is-on") + '" data-j="' + j + '">' + esc(sc.tab || "") + "</button>";
          }).join("") + "</div>" : "";
      return '<figure class="dk-ph" style="--k:' + k + '">' +
        '<div class="dk-ph-body"><div class="dk-ph-scr" tabindex="0" aria-label="' + esc(ph.screens[0].alt || "Scrollable screen") + '">' +
          ph.screens.map(function (sc, j) {
            return '<img class="dk-ph-img' + (j ? "" : " is-on") + '" src="assets/img/' + esc(sc.src) + '" alt="' + esc(sc.alt || "") + '" loading="lazy" draggable="false">';
          }).join("") +
        '</div><i class="dk-ph-island" aria-hidden="true"></i><i class="dk-ph-b b1"></i><i class="dk-ph-b b2"></i><i class="dk-ph-b b3"></i>' +
        '<span class="dk-ph-hint" aria-hidden="true">scroll</span></div>' +
        (ph.label ? '<figcaption class="dk-ph-label">' + esc(ph.label) + "</figcaption>" : "") + tabs + "</figure>";
    }).join("") + "</div>";
  }
  /* a hand-drawn laptop around any media: figure.laptop = true, figure.laptopNote = a handwritten note under it */
  var LAP_LID = '<svg class="dk-lap-svg" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M24 598 L22 30 Q22 4 50 3 L950 2 Q977 3 978 30 L979 598"/>' +
    '<path class="j" d="M27 596 L25 33 Q26 7 52 6 L948 5 Q975 7 975 33 L976 597"/></svg>';
  var LAP_BASE = '<svg class="dk-lap-svg" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M2 6 L998 4 L996 34 Q994 46 978 47 L22 48 Q5 47 3 34 Z"/>' +
    '<path class="j" d="M4 9 L996 7 M995 36 Q990 50 975 50 L24 51 Q8 50 5 37"/>' +
    '<path d="M420 6 Q422 18 440 18 L560 18 Q578 18 580 5"/>' +
    '<path class="h" d="M40 56 l14 -6 M80 57 l14 -6 M120 57 l14 -6 M860 57 l14 -6 M900 57 l14 -6 M940 56 l14 -6"/></svg>';
  function laptopHtml(inner, note, side) {
    return '<div class="dk-lap rise"><div class="dk-lap-lid"><i class="dk-lap-cam" aria-hidden="true"></i>' +
      '<div class="dk-lap-scr">' + inner + '</div></div><div class="dk-lap-base" aria-hidden="true"><i></i></div>' +
      (note ? '<p class="dk-lap-note' + (side === "l" ? " is-left" : "") + '">' + (side === "l" ? "" : '<svg viewBox="0 0 90 70" aria-hidden="true"><path d="M80 64 C 60 60, 30 50, 16 10"/><path d="M6 24 L15 8 L28 20"/></svg>') +
        '<span>' + String(note).split("\n").map(esc).join("<br>") + "</span>" +
        (side === "l" ? '<svg viewBox="0 0 110 60" aria-hidden="true"><path d="M6 10 C 40 6, 76 18, 100 44"/><path d="M84 44 L101 46 L100 28"/></svg>' : "") + "</p>" : "") +
      "</div>";
  }
  /* flip cards: [{ front, back }]: a mistake on the front, what I'd do now on the back */
  function flipsHtml(list) {
    return '<div class="dk-row dk-flips-row"><div class="dk-col dk-wide"><div class="dk-flips">' + list.map(function (c, i) {
      return '<button type="button" class="dk-flip rise" style="--i:' + i + '" aria-pressed="false">' +
        '<span class="dk-flip-in"><span class="dk-flip-f"><span class="dk-flip-k">mistake 0' + (i + 1) + '</span><span class="dk-flip-t">' + esc(c.front) + '</span><span class="dk-flip-cta">flip it ↻</span></span>' +
        '<span class="dk-flip-b"><span class="dk-flip-k">now I’d</span><span class="dk-flip-t">' + esc(c.back) + "</span></span></span></button>";
    }).join("") + "</div></div></div>";
  }
  /* the curve's reaction characters, drawn here (originals, not memes) */
  var FACE = '<ellipse cx="60" cy="66" rx="40" ry="38" class="ch-skin"/>';
  var CHARS = {
    smug: FACE + '<path d="M26 54h68" class="ch-ln"/><rect x="28" y="52" width="27" height="15" rx="6" class="ch-ink"/><rect x="65" y="52" width="27" height="15" rx="6" class="ch-ink"/>' +
      '<path d="M48 84 q14 8 26 -4" class="ch-ln"/><path d="M98 20 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" class="ch-spark"/><path d="M14 30 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" class="ch-spark"/>',
    confused: FACE + '<circle cx="45" cy="60" r="7" class="ch-white"/><circle cx="46" cy="61" r="3" class="ch-ink"/><circle cx="76" cy="60" r="10" class="ch-white"/><circle cx="77" cy="62" r="4" class="ch-ink"/>' +
      '<path d="M36 46 l16 -4" class="ch-ln"/><path d="M66 40 q10 -6 20 0" class="ch-ln"/><path d="M46 86 q6 -5 12 0 t12 0 t10 -2" class="ch-ln"/>' +
      '<text x="96" y="30" class="ch-q">?</text><text x="10" y="34" class="ch-q s">?</text>',
    fire: '<path d="M8 106 q6 -26 14 -14 q2 -22 14 -30 q-2 16 8 22 q8 -26 22 -34 q-4 20 6 28 q8 -18 20 -20 q-6 14 2 26 q6 -6 12 -4 q-2 14 2 26z" class="ch-fire"/>' +
      FACE + '<path d="M38 60 h14 M68 60 h14" class="ch-ln"/><path d="M48 84 q12 6 24 0" class="ch-ln"/>' +
      '<path d="M86 40 q4 8 0 12 q-4 -4 0 -12z" class="ch-sweat"/><rect x="74" y="80" width="22" height="20" rx="4" class="ch-mug"/><path d="M96 85 q8 0 8 6 t-8 6" class="ch-ln"/><path d="M80 74 q-3 -5 0 -9 M88 74 q-3 -5 0 -9" class="ch-steam"/>' +
      '<g class="ch-bub"><rect x="70" y="0" width="50" height="22" rx="11"/><text x="95" y="15">it’s fine</text></g>',
    tired: FACE + '<path d="M36 62 q8 4 16 0 M68 62 q8 4 16 0" class="ch-ln"/><path d="M38 69 q6 3 12 0 M70 69 q6 3 12 0" class="ch-bag"/><path d="M50 86 h20" class="ch-ln"/>' +
      '<circle cx="102" cy="26" r="15" class="ch-white"/><path d="M102 17 v9 l6 4" class="ch-ln"/><text x="88" y="54" class="ch-t">2 a.m.</text>' +
      '<rect x="4" y="84" width="16" height="18" rx="3" class="ch-mug"/><rect x="2" y="64" width="16" height="18" rx="3" class="ch-mug"/>',
    zen: '<circle cx="60" cy="66" r="52" class="ch-halo"/>' + FACE + '<path d="M38 62 q7 -7 14 0 M68 62 q7 -7 14 0" class="ch-ln"/><path d="M46 80 q14 12 28 0" class="ch-ln"/>' +
      '<circle cx="36" cy="76" r="6" class="ch-blush"/><circle cx="84" cy="76" r="6" class="ch-blush"/><path d="M100 20 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" class="ch-spark"/>'
  };
  function charHtml(kind) {
    return CHARS[kind] ? '<svg class="dk-ch" viewBox="-4 -4 128 120" aria-hidden="true">' + CHARS[kind] + "</svg>" : "";
  }
  /* ---------- Anti-portfolio pieces (MRreserve, 14 Dec) ---------- */
  var BULB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="ab-l" d="M3 18 L4.5 8 L9 12 L12 5 L11 9 L13 11 L11.5 14 L12.5 18 Z"/><path class="ab-r" d="M12 5 L15 12 L19.5 8 L21 18 L12.5 18 L11.5 14 L13 11 L11 9 Z"/><path d="M4 21h16"/></svg>';  /* a cracked crown: ego, breaking */
  function antiBadge() {
    return '<a class="dk-antibadge" href="anti.html" aria-label="Also an Anti-portfolio story">' + BULB +
      '<span class="dk-antitip">Also an Anti-portfolio story</span></a>';
  }
  /* drag to compare two images: { compare: { before, after, labels: [a, b], alt } } */
  function compareHtml(f) {
    var c = f.compare;
    return '<div class="dk-cmp rise" style="--p:50%" role="group" aria-label="' + esc(c.alt || "") + '">' +
      '<img src="assets/img/' + esc(c.after) + '" alt="' + esc((c.labels || [])[1] || "") + '" draggable="false">' +
      '<div class="dk-cmp-top"><img src="assets/img/' + esc(c.before) + '" alt="' + esc((c.labels || [])[0] || "") + '" draggable="false"></div>' +
      '<span class="dk-cmp-l a">' + esc((c.labels || [])[0] || "Before") + '</span><span class="dk-cmp-l b">' + esc((c.labels || [])[1] || "After") + "</span>" +
      '<input class="dk-cmp-range" type="range" min="0" max="100" value="50" aria-label="Drag to compare">' +
      '<span class="dk-cmp-bar" aria-hidden="true"><i>&#8596;</i></span></div>';
  }
  /* a curve of points: { curve: { yLabel, xLabel, points: [{ x, y, label, note }] } } (x, y from 0 to 100) */
  function curveHtml(f) {
    var c = f.curve, W = 1000, H = 420, pad = 40;
    var pts = c.points.map(function (q) { return [pad + q.x / 100 * (W - 2 * pad), H - pad - q.y / 100 * (H - 2 * pad)]; });
    var d = "M" + pts[0][0] + "," + pts[0][1];
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2;
      d += " C" + mx + "," + a[1] + " " + mx + "," + b[1] + " " + b[0] + "," + b[1];
    }
    var dots = c.points.map(function (q, i) {
      var x = pts[i][0] / W * 100, y = pts[i][1] / H * 100;
      return '<button class="dk-cv-pt' + (q.y < 35 ? " is-low" : "") + '" style="left:' + x.toFixed(2) + "%;top:" + y.toFixed(2) + '%;--i:' + i + '" type="button">' +
        '<span class="dk-cv-dot"></span><span class="dk-cv-lab">' + esc(q.label) + '</span>' +
        (q.note ? '<span class="dk-cv-note">' + esc(q.note) + "</span>" : "") +
        (q.char ? '<span class="dk-cv-ch">' + charHtml(q.char) + "</span>" : "") + "</button>";
    }).join("");
    return '<div class="dk-curve rise">' +
      '<svg viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" aria-hidden="true">' +
        '<line x1="' + pad + '" y1="' + (H - pad) + '" x2="' + (W - pad / 2) + '" y2="' + (H - pad) + '" class="dk-cv-ax"/>' +
        '<line x1="' + pad + '" y1="' + (H - pad) + '" x2="' + pad + '" y2="' + pad / 2 + '" class="dk-cv-ax"/>' +
        '<path class="dk-cv-line" pathLength="1" d="' + d + '"/></svg>' +
      '<span class="dk-cv-y">' + esc(c.yLabel || "") + '</span><span class="dk-cv-x">' + esc(c.xLabel || "") + "</span>" +
      dots + "</div>";
  }
  function curveBlock(f) {
    if (!f.curve.scroll) return curveHtml(f);
    return '<div class="dk-cvpin" style="--n:' + f.curve.points.length + '"><div class="dk-cvstick">' + curveHtml(f) +
      '<p class="dk-cv-stage" aria-live="polite"><span class="dk-cv-sn"></span><span class="dk-cv-st"></span></p>' +
      '<p class="dk-cv-hint">keep scrolling</p></div></div>';
  }
  /* polls: [{ id, q, options: [{ icon, text, reply }] }]. After a vote, every option
     shows its share as a bar. Counts come from NZ.pollStore (set in core or below);
     without one, only the visitor's own vote is shown. */
  function pollsHtml(ps) {
    if (!ps) return "";
    return '<section class="dk-row dk-polls" aria-labelledby="dk-h-polls">' +
      '<div class="dk-col dk-l"><h2 class="sh-h dk-h rise" id="dk-h-polls">' + esc(ps.heading || "Your Turn") + "</h2>" +
      "</div>" +
      (ps.intro ? '<div class="dk-col dk-r"><div class="sh-text dk-body rise">' + paras(ps.intro) + "</div></div>" : "") +
      "</section>" +
      '<section class="dk-row dk-polls-cards"><div class="dk-col dk-wide dk-poll-grid">' + ps.items.map(function (pl, k) {
        return '<div class="dk-poll rise" data-poll="' + k + '">' +
          '<p class="dk-poll-n">Poll 0' + (k + 1) + '</p><p class="dk-poll-q">' + esc(pl.q) + "</p>" +
          '<div class="dk-poll-opts">' + pl.options.map(function (o, j) {
            return '<button type="button" class="dk-poll-o" data-j="' + j + '">' +
              '<span class="dk-poll-fill" aria-hidden="true"></span>' +
              '<span class="dk-poll-e" aria-hidden="true">' + esc(o.icon || "") + "</span>" +
              '<span class="dk-poll-t">' + esc(o.text) + "</span>" +
              '<span class="dk-poll-pc"></span></button>';
          }).join("") + "</div>" +
          '<div class="dk-poll-foot"><p class="dk-poll-r" aria-live="polite"></p><p class="dk-poll-tot"></p></div></div>';
      }).join("") + "</div></section>";
  }

  /* code highlights (Nil's Planner, 19 Dec): figure.code = [{ title, text }]; lines starting with // are comments */
  function codeHtml(list) {
    return '<div class="dk-code-set">' + list.map(function (c) {
      var body = String(c.text).split("\n").map(function (ln) {
        var i = ln.indexOf("//");
        return i < 0 ? esc(ln) : esc(ln.slice(0, i)) + '<span class="cm">' + esc(ln.slice(i)) + "</span>";
      }).join("\n");
      return '<figure class="dk-code rise"><figcaption class="dk-code-bar"><i></i><i></i><i></i><span>' + esc(c.title || "") + '</span></figcaption><pre><code>' + body + "</code></pre></figure>";
    }).join("") + "</div>";
  }
  function mediaHtml(f) {
    if (f.tiles) return window.NZ_TILES.html(f.tiles);  /* gift registry: registry.js */
    if (f.code) return codeHtml(f.code);
    /* a live page inside the frame (Perpla demo, 19 Dec): figure.iframe = "demo/x.html", drawn at 1440x900 and scaled to fit */
    if (f.iframe && !f.laptop) return '<div class="dk-ifr"><iframe src="' + esc(f.iframe) + '" title="' + esc(f.alt || "Live demo") + '" loading="lazy"></iframe></div>';
    if (f.laptop) return laptopHtml(mediaHtml(Object.assign({}, f, { laptop: false, caption: null, credit: null })), f.laptopNote, f.laptopNoteSide);
    if (f.phones) return phonesHtml(f);
    if (f.compare) return compareHtml(f);
    if (f.curve) return curveBlock(f);
    if (f.screens) return screensHtml(f);
    if (f.diagram) return diagramHtml(f.diagram);
    if (f.pool) return poolHtml(f);
    /* toggle (AKID landmark): two named states of one drawing, switched by buttons, cycling until clicked.
       figure: { art, toggle: [{ id, label, note }] } */
    if (f.art && f.toggle) {
      return '<div class="dk-tog rise" data-tog>' +
        '<div class="dk-tog-btns" role="tablist">' + f.toggle.map(function (t, i) {
          return '<button type="button" role="tab" class="dk-tog-btn' + (i ? "" : " is-on") + '" aria-selected="' + !i + '" data-st="' + esc(t.id) + '">' + esc(t.label) + "</button>";
        }).join("") + (f.hint ? hintHtml(f.hint, "left") : "") + "</div>" +
        '<div class="dk-art dk-art-' + esc(f.art) + ' rise" data-state="' + esc(f.toggle[0].id) + '">' + ((window.NZ_ART || {})[f.art] || "") + "</div>" +
        '<div class="dk-tog-notes">' + f.toggle.map(function (t, i) {
          return '<p class="dk-tog-note' + (i ? "" : " is-on") + '" data-st="' + esc(t.id) + '">' + inline(t.note || "") + "</p>";
        }).join("") + "</div></div>";
    }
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
    /* a big frameless screen (Perpla, 19 Dec): figure.screen = true, with video/poster or src; no device mockup */
    if (f.screen) {
      return '<figure class="dk-row dk-fig dk-screenfig"' + mt(f.mt) + '><div class="dk-col dk-wide"><div class="dk-screen rise">' + (f.video
          ? '<video src="assets/img/' + esc(f.video) + '"' + (f.poster ? ' poster="assets/img/' + esc(f.poster) + '"' : "") +
            ' autoplay muted loop playsinline preload="metadata" aria-label="' + esc(f.alt || "") + '"></video>'
          : '<img src="assets/img/' + esc(f.src) + '" alt="' + esc(f.alt || "") + '" loading="lazy">') + "</div>" +
          (f.caption ? '<figcaption class="dk-cap rise">' + esc(f.caption) + "</figcaption>" : "") +
        "</div></figure>";
    }
    if (f.tiles || f.screens || f.compare || f.curve || f.phones || f.laptop || f.code) {
      return '<figure class="dk-row dk-fig"><div class="dk-col dk-wide">' + mediaHtml(f) +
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
      return '<figure class="dk-row dk-fig"><div class="dk-col dk-wide">' + (f.hint ? hintHtml(f.hint, "down") : "") + diagramHtml(f.diagram) +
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
          : sg.wide ?
        '<div class="stg-set stg-set-wide">' +
          '<figure class="stg-wide sh-in" style="--d:.15s"><div class="dk-art">' + ((window.NZ_ART || {})[sg.wide] || "") + "</div></figure>" +
          '<p class="stg-cap">' + esc(sg.caption || "").replace(/\n/g, "<br>") + "</p>" +
          '<h1 class="stg-name sh-in" style="--d:.45s"><sup>&deg;</sup>' + esc(sg.name || p.title) + "</h1>" +
        "</div>"
          :
        '<div class="stg-set">' +
          '<div class="stg-tile sh-in" style="--d:.15s">' +
            (sg.art ? '<div class="dk-art stg-art rise">' + ((window.NZ_ART || {})[sg.art] || "") + "</div>" : "") +
            '<p class="stg-cap">' + esc(sg.caption || "").replace(/\n/g, "<br>") + "</p>" +
          "</div>" +
          '<figure class="stg-photo sh-in" style="--d:.3s"><img src="assets/img/' + esc(sg.photo) + '" alt="' + esc(sg.photoAlt || "") + '">' +
            (sg.credit ? '<a class="dk-credit" href="' + esc(sg.creditUrl || "#") + '" target="_blank" rel="noopener">' + esc(sg.credit) + "</a>" : "") + "</figure>" +
          '<h1 class="stg-name sh-in" style="--d:.45s"><sup>&deg;</sup>' + esc(sg.name || p.title) + (p.anti ? antiBadge() : "") + "</h1>" +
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
    pollsHtml(p.polls) +
  "</div>";
  document.querySelector(".board").classList.add("is-dark");

  /* compare sliders: the range input moves the split */
  Array.prototype.forEach.call(host.querySelectorAll(".dk-cmp"), function (c) {
    var r = c.querySelector(".dk-cmp-range");
    r.addEventListener("input", function () { c.style.setProperty("--p", r.value + "%"); });
  });
  /* ---------- devices, flips, the scrolling curve and canvas frames (MRreserve, 14 Dec) ---------- */
  host.querySelectorAll(".dk-ph").forEach(function (ph) {
    var scr = ph.querySelector(".dk-ph-scr"), imgs = ph.querySelectorAll(".dk-ph-img");
    scr.addEventListener("scroll", function () { if (scr.scrollTop > 20) ph.classList.add("scrolled"); }, { passive: true });
    /* no "scroll" hint on a screen that fits */
    function fit() { ph.classList.toggle("fits", scr.scrollHeight <= scr.clientHeight + 4); }
    imgs.forEach(function (im) { im.addEventListener("load", fit); });
    window.addEventListener("resize", fit); setTimeout(fit, 300);
    ph.addEventListener("click", function () { setTimeout(fit, 30); });
    ph.querySelectorAll(".dk-ph-tab").forEach(function (t) {
      t.addEventListener("click", function () {
        var j = +t.getAttribute("data-j");
        ph.querySelectorAll(".dk-ph-tab").forEach(function (o) { o.classList.toggle("is-on", o === t); });
        imgs.forEach(function (im, k) { im.classList.toggle("is-on", k === j); });
        scr.scrollTop = 0; scr.setAttribute("aria-label", imgs[j].alt);
      });
    });
  });
  if (window.NZ_TILES) window.NZ_TILES.wire(host);
  host.querySelectorAll(".dk-flip").forEach(function (b) {
    b.addEventListener("click", function () {
      var on = b.classList.toggle("is-flipped"); b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  });
  var motionOK = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  /* the compare slider tidies itself once: from all-messy to the middle */
  if ("IntersectionObserver" in window) {
    var cmpIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        cmpIO.unobserve(e.target);
        if (!motionOK) return;
        var c = e.target, r = c.querySelector(".dk-cmp-range"), t0 = null;
        (function sweep(t) {
          if (t0 === null) t0 = t;
          var k = Math.min(1, (t - t0) / 2200), v = 100 - 50 * (1 - Math.pow(1 - k, 3));
          if (c.classList.contains("touched")) return;
          c.style.setProperty("--p", v + "%"); r.value = v;
          if (k < 1) requestAnimationFrame(sweep);
        })(performance.now());
      });
    }, { threshold: 0.6 });
    host.querySelectorAll(".dk-cmp").forEach(function (c) {
      cmpIO.observe(c);
      c.querySelector(".dk-cmp-range").addEventListener("pointerdown", function () { c.classList.add("touched"); });
    });
  }
  /* the curve draws itself as you scroll through its pinned box */
  host.querySelectorAll(".dk-cvpin").forEach(function (pin) {
    var path = pin.querySelector(".dk-cv-line"), pts = pin.querySelectorAll(".dk-cv-pt");
    var data = ((p.study && p.study.figure && p.study.figure.curve) || {}).points || [];
    var sn = pin.querySelector(".dk-cv-sn"), st = pin.querySelector(".dk-cv-st"), last = -2;
    pin.classList.add("is-live");
    function upd() {
      var r = pin.getBoundingClientRect(), span = r.height - window.innerHeight;
      var k = motionOK ? Math.max(0, Math.min(1, -r.top / (span || 1))) : 1;
      var d = Math.min(1, k * 1.08);
      path.style.strokeDashoffset = String(1 - d);
      var now = -1;
      data.forEach(function (q, i) { if (d * 100 >= q.x - 1) now = i; });
      pts.forEach(function (el, i) { el.classList.toggle("is-on", i <= now); el.classList.toggle("is-now", i === now); });
      pin.classList.toggle("is-done", k > 0.97);
      if (now !== last) {
        last = now;
        sn.textContent = now < 0 ? "" : "0" + (now + 1) + " / 0" + data.length;
        st.textContent = now < 0 ? "" : data[now].note || "";
      }
    }
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    upd();
  });
  /* canvas frames: every section wears a Figma frame name; messy at the top, tidy by the end */
  if (p.frames) {
    var steps = host.querySelectorAll(".dk-step");
    Object.keys(p.frames).forEach(function (key) {
      var fr = p.frames[key], m = /^step(\d)$/.exec(key);
      var el = m ? steps[+m[1]] : host.querySelector(".dk-" + key);
      if (!el) return;
      el.classList.add("dk-fr");
      el.style.setProperty("--m", fr.mess || 0);
      var lab = document.createElement("span");
      lab.className = "dk-frlab" + (fr.mess ? " is-messy" : " is-tidy");
      lab.setAttribute("aria-hidden", "true");
      lab.innerHTML = (fr.mess ? "" : '<i class="dk-fr-al">⫶</i>') + esc(fr.name) + (fr.warn ? '<b class="dk-fr-warn">' + esc(fr.warn) + "</b>" : "");
      el.insertBefore(lab, el.firstChild);
    });
    host.querySelector(".sh").classList.add("dk-canvas");
  }
  /* polls: one vote per poll per browser; then the shares show as bars */
  var store = window.NZ_POLLS || null;
  Array.prototype.forEach.call(host.querySelectorAll(".dk-poll"), function (el) {
    var pl = p.polls.items[+el.getAttribute("data-poll")];
    var key = "nz-poll-" + p.slug + "-" + (pl.id || el.getAttribute("data-poll"));
    var opts = el.querySelectorAll(".dk-poll-o");
    function show(pick, counts) {
      counts = (counts || pl.options.map(function () { return 0; })).slice();
      var total = counts.reduce(function (a, b) { return a + b; }, 0) || 1;
      Array.prototype.forEach.call(opts, function (o, j) {
        var pc = Math.round(counts[j] / total * 100);
        o.classList.toggle("is-on", j === pick);
        o.style.setProperty("--pc", pc + "%");
        o.querySelector(".dk-poll-pc").textContent = pc + "%";
        o.setAttribute("aria-pressed", j === pick ? "true" : "false");
      });
      el.querySelector(".dk-poll-r").textContent = pl.options[pick].reply || "";
      el.querySelector(".dk-poll-tot").textContent = total + (total === 1 ? " vote" : " votes");
      el.classList.add("is-done");
    }
    var done = null; try { done = localStorage.getItem(key); } catch (e) {}
    if (done !== null) {
      var j0 = +done;
      (store ? store.get(key, pl.options.length) : Promise.resolve(null)).then(function (c) {
        if (!c) { c = pl.options.map(function (_, j) { return j === j0 ? 1 : 0; }); }
        show(j0, c);
      });
    }
    Array.prototype.forEach.call(opts, function (b) {
      b.addEventListener("click", function () {
        if (el.classList.contains("is-done")) return;
        var j = +b.getAttribute("data-j");
        try { localStorage.setItem(key, j); } catch (e) {}
        (store ? store.vote(key, j, pl.options.length) : Promise.resolve(null)).then(function (c) {
          if (!c) { c = pl.options.map(function (_, i) { return i === j ? 1 : 0; }); }
          show(j, c);
        }, function () { show(j, null); });
      });
    });
  });

  host.querySelectorAll(".dk-ifr").forEach(function (el) {
    var fit = function () { el.style.setProperty("--s", el.clientWidth / 1440); };
    fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(el); else window.addEventListener("resize", fit);
  });

  /* small screens: the demo inside the laptop is too small to use, so a tap opens it full screen */
  if (window.matchMedia && window.matchMedia("(max-width: 999px)").matches) {
    host.querySelectorAll(".dk-lap .dk-ifr").forEach(function (el) {
      var a = document.createElement("a");
      a.className = "dk-ifr-open"; a.href = el.querySelector("iframe").getAttribute("src");
      a.setAttribute("aria-label", "Open the live demo full screen");
      el.appendChild(a);
      var note = el.closest(".dk-lap").parentNode.querySelector(".dk-lap-note span");
      if (note) note.textContent = "it's live, tap to open it. all sample data";
    });
  }

  /* touch screens have no hover: the notes say "tap" there */
  if (window.matchMedia && window.matchMedia("(hover: none)").matches) {
    host.querySelectorAll(".dk-cap, .pb-cap, .dk-hint span").forEach(function (el) {
      if (/hover/i.test(el.textContent)) el.innerHTML = el.innerHTML.replace(/hover or tap/g, "tap").replace(/Hover/g, "Tap").replace(/hover/g, "tap");
    });
  }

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

  /* toggles: buttons switch the drawing's state; it cycles on its own until someone clicks */
  host.querySelectorAll("[data-tog]").forEach(function (tg) {
    var art = tg.querySelector(".dk-art"), btns = tg.querySelectorAll(".dk-tog-btn"), notes = tg.querySelectorAll(".dk-tog-note");
    var ids = Array.prototype.map.call(btns, function (b) { return b.getAttribute("data-st"); }), k = 0, auto = true;
    function set(id) {
      art.setAttribute("data-state", id); k = ids.indexOf(id);
      btns.forEach(function (b) { var on = b.getAttribute("data-st") === id; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
      notes.forEach(function (n) { n.classList.toggle("is-on", n.getAttribute("data-st") === id); });
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { auto = false; set(b.getAttribute("data-st")); }); });
    setInterval(function () { if (auto && tg.classList.contains("in")) set(ids[(k + 1) % ids.length]); }, 4200);
  });

  /* eras: two beats, looping while on screen: sustainable (present -> future), then regenerative (past <-> future) */
  host.querySelectorAll(".dg-eras").forEach(function (er) {
    var dg = er.closest(".dg"), step = 0;
    setInterval(function () {
      if (!dg.classList.contains("in")) return;
      step = (step + 1) % 7;                 /* 1.4 s ticks: 0 reset, 1 sustainable, 3 regenerative, hold */
      if (step === 0) er.classList.remove("s1", "s2");
      if (step === 1) er.classList.add("s1");
      if (step === 3) er.classList.add("s2");
    }, 1400);
  });

  /* diagrams: hovering or focusing an element lights everything that shares a key with it */
  host.querySelectorAll(".dg").forEach(function (dg) {
    var els = dg.querySelectorAll("[data-k]");
    var touch = !!(window.matchMedia && window.matchMedia("(hover: none)").matches);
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
      if (!touch) el.addEventListener("mouseleave", function () { light(el, false); });
      el.addEventListener("focus", function () { light(el, true); });
      if (!touch) el.addEventListener("blur", function () { light(el, false); });
    });
    /* touch: a tap lights the item and keeps it lit; a tap anywhere else clears it */
    if (touch) {
      document.addEventListener("click", function (e) {
        var el = e.target.closest && e.target.closest("[data-k]");
        if (el && dg.contains(el)) light(el, true); else light(null, false);
        var cell = e.target.closest && e.target.closest(".dg-cell");
        dg.querySelectorAll(".dg-cell").forEach(function (c) { c.classList.toggle("is-tapped", c === cell); });
      });
      /* iOS only sends taps from elements that listen for them */
      dg.addEventListener("click", function () {});
    }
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
