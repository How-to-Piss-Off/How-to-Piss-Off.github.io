(function () {
  "use strict";
  var S = window.SERIES || {}, B = window.BOOKS || [];

  // Amazon stores. Same ASIN works on every store for KDP books.
  var STORES = [
    ["com", "United States"], ["co.uk", "United Kingdom"], ["ca", "Canada"],
    ["com.au", "Australia"], ["de", "Germany"], ["nl", "Netherlands"],
    ["fr", "France"], ["it", "Italy"], ["es", "Spain"], ["co.jp", "Japan"],
    ["in", "India"], ["com.mx", "Mexico"], ["com.br", "Brazil"]
  ];
  var REGION = { US: "com", GB: "co.uk", UK: "co.uk", IE: "co.uk", CA: "ca", AU: "com.au", NZ: "com.au",
    DE: "de", AT: "de", CH: "de", NL: "nl", BE: "nl", FR: "fr", IT: "it", ES: "es", JP: "co.jp",
    IN: "in", MX: "com.mx", BR: "com.br" };

  function guessStore() {
    try { var s = localStorage.getItem("store"); if (s) return s; } catch (e) {}
    var langs = navigator.languages || [navigator.language || "en-US"];
    for (var i = 0; i < langs.length; i++) {
      var r = (langs[i].split("-")[1] || "").toUpperCase();
      if (REGION[r]) return REGION[r];
    }
    return "com";
  }
  var store = guessStore();

  function amz(asin) { return "https://www.amazon." + store + "/dp/" + encodeURIComponent(asin); }
  function esc(t) { return String(t || "").replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function country(b) { return b.title.replace(/^How to Piss Off (an? )?/i, ""); }

  function bookCard(b) {
    var buy = "";
    if (b.status === "live") {
      if (b.kindleAsin) buy += '<a class="btn" style="--c:' + b.color + '" href="' + amz(b.kindleAsin) + '" target="_blank" rel="noopener" data-asin="' + esc(b.kindleAsin) + '">Kindle</a>';
      if (b.paperbackAsin) buy += '<a class="btn btn-line" href="' + amz(b.paperbackAsin) + '" target="_blank" rel="noopener" data-asin="' + esc(b.paperbackAsin) + '">Paperback</a>';
    } else {
      buy = '<span class="badge">Coming ' + esc(b.when || "soon") + "</span>";
    }
    return '<article class="book" id="' + esc(b.id) + '" style="--c:' + b.color + '">' +
      '<div class="cover-wrap">' + (b.cover ? '<img src="' + esc(b.cover) + '" alt="Cover of ' + esc(b.title) + '" width="640" height="1024" loading="lazy">' : "") + "</div>" +
      '<div class="book-text">' +
        '<p class="eyebrow">' + (b.status === "live" ? "Out now" : "Coming soon") + " · " + esc(b.alarm || "") + "</p>" +
        "<h3>" + esc(b.title) + "</h3>" +
        '<p class="sub">' + esc(b.subtitle) + "</p>" +
        '<p class="hook">' + esc(b.hook) + "</p>" +
        '<p class="inside"><b>Inside:</b> ' + esc(b.inside) + "</p>" +
        '<div class="buy">' + buy + "</div>" +
      "</div></article>";
  }

  function spine(b) {
    return '<div class="spine" style="--c:' + b.color + '"><span>' + esc(b.title) + '</span><small>' + esc(b.when ? "Coming " + b.when : "In the works") + "</small></div>";
  }

  function render() {
    var shown = B.filter(function (b) { return b.status === "live" || (b.status === "soon" && b.cover); });
    document.getElementById("live").innerHTML = shown.map(bookCard).join("");
    var up = B.filter(function (b) { return b.status !== "live"; });
    document.getElementById("upcoming").innerHTML = up.map(spine).join("") ||
      "<p>More countries are on the way.</p>";
  }

  // Store picker
  var sel = document.getElementById("store");
  sel.innerHTML = STORES.map(function (s) {
    return '<option value="' + s[0] + '"' + (s[0] === store ? " selected" : "") + ">" + s[1] + " (amazon." + s[0] + ")</option>";
  }).join("");
  sel.addEventListener("change", function () {
    store = sel.value;
    try { localStorage.setItem("store", store); } catch (e) {}
    render();
  });

  // Rotating country in the headline
  var names = B.map(function (b) { return { t: b.title.replace(/^How to Piss Off /i, ""), c: b.color }; });
  var who = document.getElementById("who"), i = 0;
  if (names.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(function () {
      i = (i + 1) % names.length;
      who.classList.add("out");
      setTimeout(function () { who.textContent = names[i].t; who.style.setProperty("--c", names[i].c); who.classList.remove("out"); }, 250);
    }, 2400);
  }
  if (names[0]) { who.textContent = names[0].t; who.style.setProperty("--c", names[0].c); }

  // Footer
  if (S.penName) { document.getElementById("pen").textContent = S.penName; }
  var soc = [];
  if (S.instagram) soc.push('<a href="https://www.instagram.com/' + encodeURIComponent(S.instagram) + '/" target="_blank" rel="noopener">Instagram @' + esc(S.instagram) + "</a>");
  if (S.seriesUrl) soc.push('<a href="' + esc(S.seriesUrl) + '" target="_blank" rel="noopener">The whole series on Amazon</a>');
  document.getElementById("social").innerHTML = soc.join(" · ");
  document.getElementById("year").textContent = new Date().getFullYear();

  // "What annoys you?" form
  var tell = document.getElementById("tell");
  if (S.annoyForm) {
    document.getElementById("annoy").src = S.annoyForm + "?embedded=true";
    document.getElementById("annoy-link").href = S.annoyForm;
  } else if (tell) { tell.hidden = true; }

  render();
})();
