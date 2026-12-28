/* Marta Pereira da Costa — EPK, versão visual. Desenha a página a partir de content.js. */
(function () {
  "use strict";
  var E = window.EPK;
  // Abre em português para quem tem o browser em português; em inglês para todos os outros.
  var browserPt = /^pt/i.test((navigator.language || "") + "");
  var state = { lang: browserPt ? "pt" : "en", bio: "short", album: 0, review: !!E.review && E.reviewOpen !== false };
  // Dentro de uma pré-visualização em moldura (ex.: artefacto do Claude) os players externos são bloqueados.
  var framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }

  var UI = {
    en: {
      nav: { bio: "Biography", music: "Music", video: "Video", photos: "Photography", press: "Press", live: "Live", technical: "Technical rider", contacts: "Contacts" },
      watch: "Watch live", listen: "Listen", contact: "Contacts",
      photoBy: "Photo", notesBtn: "Review notes", notesTitle: "Por confirmar com a Marta", oldVersion: "Versão anterior",
      words: "words", copy: "Copy this bio", copied: "Copied", copyFail: "Select the text and copy it",
      lineup: "Line-up", playAlbum: "Listen to this album", playing: "Playing below", cover: "Cover photo", openSpotify: "Open in Spotify",
      onYouTube: "Watch on YouTube", play: "Play",
      download: "Download original", downloadAll: "Download all photos", credit: "Photo", open: "Enlarge",
      articles: "Articles", by: "by",
      formats: "Available formats", dates: "Dates", thDate: "Date", thHall: "Venue", thCity: "City",
      minimum: "Minimum requirements", socials: "Follow",
      footRights: "All rights reserved. Photographs remain the property of their authors and must be credited.",
      footUpdated: "Last updated", footDraft: "Draft for approval. This page is not listed in search engines."
    },
    pt: {
      nav: { bio: "Biografia", music: "Música", video: "Vídeo", photos: "Fotografia", press: "Imprensa", live: "Ao vivo", technical: "Ficha técnica", contacts: "Contactos" },
      watch: "Ver ao vivo", listen: "Ouvir", contact: "Contactos",
      photoBy: "Fotografia", notesBtn: "Notas de revisão", notesTitle: "Por confirmar com a Marta", oldVersion: "Versão anterior",
      words: "palavras", copy: "Copiar esta bio", copied: "Copiada", copyFail: "Seleciona o texto e copia",
      lineup: "Formação", playAlbum: "Ouvir este álbum", playing: "A tocar em baixo", cover: "Fotografia da capa", openSpotify: "Abrir no Spotify",
      onYouTube: "Ver no YouTube", play: "Reproduzir",
      download: "Descarregar original", downloadAll: "Descarregar todas as fotografias", credit: "Fotografia", open: "Ampliar",
      articles: "Artigos", by: "por",
      formats: "Formatos disponíveis", dates: "Datas", thDate: "Data", thHall: "Sala", thCity: "Cidade",
      minimum: "Necessidades mínimas", socials: "Seguir",
      footRights: "Todos os direitos reservados. As fotografias pertencem aos seus autores e devem ser creditadas.",
      footUpdated: "Última atualização", footDraft: "Rascunho para aprovação. Esta página não aparece nos motores de pesquisa."
    }
  };

  function u() { return UI[state.lang]; }
  function t(v) { return v == null ? "" : (typeof v === "string" ? v : (v[state.lang] || v.en || "")); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(iso) {
    var d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString(state.lang === "pt" ? "pt-PT" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  }
  function notes() {
    var list = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) list = list.concat(arguments[i]);
    if (!list.length) return "";
    return '<aside class="note"><strong>' + esc(u().notesTitle) + "</strong><ul>" +
      list.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul></aside>";
  }
  function countNotes() {
    var n = 0;
    Object.keys(E).forEach(function (k) { if (E[k] && E[k].notes) n += E[k].notes.length; });
    return n;
  }
  function photoSrc(key, size) { return "assets/photos/" + key + "-" + size + ".jpg"; }
  function driveView(id) { return "https://drive.google.com/file/d/" + id + "/view"; }
  function wordmark(tag, cls, attrs) {
    return "<" + tag + ' class="wm ' + cls + '"' + (attrs || "") + ' aria-label="' + esc(E.artist) + '">' +
      '<span class="wm-a" aria-hidden="true">Marta</span><span class="wm-b" aria-hidden="true">Pereira da Costa</span></' + tag + ">";
  }
  function band(name) { return (E.hero.bands || {})[name] || {}; }

  /* ---------- Blocos ---------- */
  function bar() {
    var n = u().nav;
    var links = Object.keys(n).map(function (k) { return '<a href="#' + k + '">' + esc(n[k]) + "</a>"; }).join("");
    var tools = '<div class="seg" role="group" aria-label="Language">' +
      '<button type="button" data-lang="en" aria-pressed="' + (state.lang === "en") + '">EN</button>' +
      '<button type="button" data-lang="pt" aria-pressed="' + (state.lang === "pt") + '">PT</button></div>';
    if (E.review) {
      tools += '<button type="button" class="notes-toggle" id="notes-toggle" aria-pressed="' + state.review + '">' +
        "<span>" + esc(u().notesBtn) + " </span>(" + countNotes() + ")</button>" +
        '<a class="old-link" href="v1/index.html">' + esc(u().oldVersion) + "</a>";
    }
    return wordmark("a", "wm-bar", ' href="#top"') +
      '<nav class="bar-nav" aria-label="Sections">' + links + "</nav>" +
      '<div class="bar-tools">' + tools + "</div>";
  }

  function hero() {
    return '<section class="hero" id="top">' +
      '<img class="hero-img" src="' + photoSrc(E.hero.photo, "lg") + '" alt="Marta Pereira da Costa seated at a wooden table with her Portuguese guitar" fetchpriority="high">' +
      '<div class="shade"></div>' +
      '<div class="hero-in">' + wordmark("h1", "wm-hero") +
      '<p class="hero-tag">' + esc(t(E.hero.tagline)) + "</p>" +
      '<div class="hero-actions">' +
      '<a class="btn" href="#video">' + esc(u().watch) + "</a>" +
      '<a class="btn btn-line" href="#music">' + esc(u().listen) + "</a>" +
      '<a class="btn btn-line" href="#contacts">' + esc(u().contact) + "</a></div></div>" +
      '<span class="credit">' + esc(u().photoBy) + ": " + esc(E.hero.credit) + "</span></section>";
  }

  function pitch() {
    var b = band("pitch");
    return '<section class="band band-pitch on-dark" id="pitch">' +
      (b.photo ? '<img class="band-img" src="' + photoSrc(b.photo, "lg") + '" alt="" loading="lazy">' : "") +
      '<div class="shade"></div><div class="band-in"><p class="pitch">' + esc(t(E.pitch)) + "</p>" + notes(E.hero.notes, E.pitch.notes) + "</div>" +
      (b.credit ? '<span class="credit">' + esc(u().photoBy) + ": " + esc(b.credit) + "</span>" : "") + "</section>";
  }

  function bios() {
    var B = E.bios, b = band("bio");
    var tabs = B.versions.map(function (v) {
      var on = v.id === state.bio;
      return '<button type="button" class="tab" role="tab" id="tab-' + v.id + '" data-bio="' + v.id + '" aria-selected="' + on +
        '" aria-controls="bio-panel" tabindex="' + (on ? 0 : -1) + '">' + esc(t(v.label)) + " · " + v.words + " " + esc(u().words) +
        "<small>" + esc(t(v.use)) + "</small></button>";
    }).join("");
    var cur = B.versions.filter(function (v) { return v.id === state.bio; })[0];
    var text = (cur.text[state.lang] || cur.text.en).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    var members = E.lineup.members.map(function (m, i) {
      var bio = t(m.bio);
      return '<details class="member"' + (i === 0 ? " open" : "") + '><summary><span class="m-name">' + esc(m.name) + '</span><span class="m-inst">' + esc(t(m.instrument)) + "</span></summary>" +
        (bio ? "<p>" + esc(bio) + "</p>" : "") + "</details>";
    }).join("");
    return '<section class="sec" id="bio"><div class="in"><div class="split">' +
      '<figure class="split-img"><img src="' + photoSrc(b.photo, "lg") + '" alt="Marta Pereira da Costa with her Portuguese guitar" loading="lazy">' +
      "<figcaption>" + esc(u().photoBy) + ": " + esc(b.credit) + "</figcaption></figure>" +
      '<div class="split-txt"><h2>' + esc(u().nav.bio) + "</h2>" +
      '<div class="tabs" role="tablist" aria-label="' + esc(u().nav.bio) + '">' + tabs + "</div>" +
      '<div class="bio-text" id="bio-panel" role="tabpanel" aria-labelledby="tab-' + cur.id + '">' + text + "</div>" +
      '<div class="bio-tools"><button type="button" class="btn btn-line btn-small" id="copy-bio">' + esc(u().copy) + "</button>" +
      '<span class="copied" id="copy-status" role="status"></span></div>' +
      '<blockquote class="quote"><p>“' + esc(t(B.quote)) + '”</p><cite>' + esc(E.artist) + "</cite></blockquote>" +
      notes(B.notes) + "</div></div></div></section>" +
      '<section class="sec sec-soft" id="lineup"><div class="in"><h2>' + esc(u().lineup) + '</h2><div class="members">' + members + "</div>" +
      notes(E.lineup.notes) + "</div></section>";
  }

  function playerHtml() {
    var a = E.music.albums[state.album];
    var url = "https://open.spotify.com/album/" + a.spotifyAlbumId;
    if (framed) return '<p class="center"><a class="btn" href="' + url + '" target="_blank" rel="noopener">' + esc(u().openSpotify) + ": " + esc(a.title) + "</a></p>";
    return '<iframe title="Spotify: ' + esc(a.title) + '" src="https://open.spotify.com/embed/album/' + a.spotifyAlbumId +
      '" height="352" loading="lazy" allow="encrypted-media; clipboard-write; fullscreen; picture-in-picture"></iframe>';
  }
  function music() {
    var M = E.music;
    var albums = M.albums.map(function (a, i) {
      var on = i === state.album;
      return '<article class="album' + (on ? " is-on" : "") + '">' +
        '<button type="button" class="album-cover" data-album="' + i + '" aria-label="' + esc(u().playAlbum) + ": " + esc(a.title) + '">' +
        '<img src="' + photoSrc(a.cover, "lg") + '" alt="' + esc(a.title) + ' album cover" loading="lazy"></button>' +
        "<h3>" + esc(a.title) + '</h3><p class="year">' + a.year + "</p>" +
        "<p>" + esc(t(a.line)) + "</p><p>" + esc(t(a.detail)) + "</p>" +
        (a.coverCredit ? '<p class="cap">' + esc(u().cover) + ": " + esc(a.coverCredit) + "</p>" : "") +
        '<button type="button" class="btn' + (on ? "" : " btn-line") + ' btn-small" data-album="' + i + '" aria-pressed="' + on + '">' +
        esc(on ? u().playing : u().playAlbum) + "</button></article>";
    }).join("");
    var links = E.listen.links.filter(function (l) { return l.url; }).map(function (l) {
      return '<a class="btn btn-line btn-small" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
    }).join("");
    return '<section class="sec sec-night on-dark" id="music"><div class="in"><h2>' + esc(u().nav.music) + "</h2>" +
      '<div class="albums">' + albums + "</div>" +
      '<p class="single">' + esc(t(M.single)) + "</p>" +
      '<div class="player" id="player">' + playerHtml() + "</div>" +
      '<div class="links">' + links + "</div>" + notes(E.listen.notes, M.notes) + "</div></section>";
  }

  function ytCard(v) {
    var url = "https://www.youtube.com/watch?v=" + v.id + (v.start ? "&t=" + v.start + "s" : "");
    return '<div><button type="button" class="yt" data-yt="' + esc(v.id) + '" data-start="' + (v.start || 0) + '" data-url="' + esc(url) +
      '" aria-label="' + esc(u().play) + ": " + esc(t(v.title)) + '">' +
      '<img src="https://i.ytimg.com/vi/' + esc(v.id) + '/maxresdefault.jpg" alt="" loading="lazy">' +
      '<span class="play" aria-hidden="true"></span><span class="yt-title">' + esc(t(v.title)) + "<small>" + esc(v.channel) + "</small></span></button>" +
      '<a class="yt-link" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(u().onYouTube) + "</a></div>";
  }
  function video() {
    var V = E.video;
    var groups = V.groups.map(function (g) {
      return '<h3 class="sub">' + esc(t(g.label)) + '</h3><div class="vgrid">' + g.items.map(ytCard).join("") + "</div>";
    }).join("");
    return '<section class="sec sec-black on-dark" id="video"><div class="in"><h2>' + esc(u().nav.video) + "</h2>" +
      '<div class="vfeat">' + V.featured.map(ytCard).join("") + "</div>" + groups + notes(V.notes) + "</div></section>";
  }

  var allPhotos = [];
  function photoFig(p) {
    var i = allPhotos.push(p) - 1;
    var r = (p.w / p.h).toFixed(3);
    return '<figure class="jp" style="--r:' + r + '"><button type="button" data-photo="' + i + '" aria-label="' + esc(u().open) + ": " + esc(t(p.name)) + '">' +
      '<img src="' + photoSrc(p.key, "sm") + '" alt="' + esc(t(p.name)) + '" loading="lazy" width="' + p.w + '" height="' + p.h + '"></button>' +
      "<figcaption><b>" + esc(t(p.name)) + "</b>" + (p.credit ? esc(u().credit) + ": " + esc(p.credit) : "") + "</figcaption></figure>";
  }
  function photos() {
    var P = E.photos;
    allPhotos = [];
    var groups = P.groups.map(function (g) {
      return '<h3 class="sub">' + esc(t(g.label)) + '</h3><div class="jgrid">' + g.items.map(photoFig).join("") + "</div>";
    }).join("");
    return '<section class="sec sec-photos" id="photos"><h2>' + esc(u().nav.photos) + "</h2>" + groups +
      notes(P.notes) +
      '<p class="dl-all"><a class="btn" href="' + esc(P.folder) + '" target="_blank" rel="noopener">' + esc(u().downloadAll) + "</a></p></section>";
  }

  function quoteHtml(r, cls) {
    var src = esc(r.source) + ", " + esc(t(r.country)) + (r.year ? ", " + r.year : "");
    if (r.url) src = '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + src + "</a>";
    return '<blockquote class="' + cls + '"><p>“' + esc(r.quote) + '”</p><footer>' + src + "</footer></blockquote>";
  }
  function press() {
    var P = E.press, b = band("press");
    var arts = P.featured.concat(P.latest).map(function (a) {
      return '<a class="art" href="' + esc(a.url) + '" target="_blank" rel="noopener"><b>' + esc(a.outlet) + "</b><span>" + esc(a.title) + "</span>" +
        "<small>" + esc(t(a.country)) + ", " + fmtDate(a.date) + ", " + esc(u().by) + " " + esc(a.author) + "</small></a>";
    }).join("");
    return '<section class="band band-press on-dark" id="press">' +
      (b.photo ? '<img class="band-img" src="' + photoSrc(b.photo, "lg") + '" alt="" loading="lazy">' : "") +
      '<div class="shade"></div><div class="band-in"><h2>' + esc(u().nav.press) + "</h2>" + quoteHtml(P.reviews[0], "lead-quote") + "</div>" +
      (b.credit ? '<span class="credit">' + esc(u().photoBy) + ": " + esc(b.credit) + "</span>" : "") + "</section>" +
      '<section class="sec"><div class="quotes">' + P.reviews.slice(1).map(function (r) { return quoteHtml(r, "pq"); }).join("") + "</div></section>" +
      '<section class="sec sec-soft"><div class="in"><h3 class="sub">' + esc(u().articles) + '</h3><div class="arts">' + arts + "</div>" + notes(P.notes) + "</div></section>";
  }

  function live() {
    var L = E.live, x = u(), b = band("live");
    var cards = L.formats.map(function (f) {
      return '<article class="format"><h3>' + esc(t(f.format)) + "</h3><p>" + esc(t(f.lineup)) + '</p><p class="dur">' + esc(f.duration) +
        '</p><p class="venue">' + esc(t(f.venue)) + "</p></article>";
    }).join("");
    var dates = "";
    if (L.dates.length) {
      dates = '<h3 class="sub">' + esc(x.dates) + "</h3><table><thead><tr><th>" + esc(x.thDate) + "</th><th>" + esc(x.thHall) + "</th><th>" + esc(x.thCity) +
        "</th></tr></thead><tbody>" + L.dates.map(function (r) {
          return "<tr><td>" + fmtDate(r.date) + "</td><td>" + esc(r.venue) + "</td><td>" + esc(r.city) + (r.country ? ", " + esc(r.country) : "") + "</td></tr>";
        }).join("") + "</tbody></table>";
    }
    return '<section class="band band-live on-dark" id="live">' +
      (b.photo ? '<img class="band-img" src="' + photoSrc(b.photo, "lg") + '" alt="" loading="lazy">' : "") +
      '<div class="shade"></div><div class="band-in"><h2>' + esc(x.formats) + '</h2><div class="formats">' + cards + "</div>" + dates + notes(L.notes) + "</div>" +
      (b.credit ? '<span class="credit">' + esc(x.photoBy) + ": " + esc(b.credit) + "</span>" : "") + "</section>";
  }

  function technical() {
    var T = E.tech, x = u(), body = "";
    var files = T.riderFiles.map(function (f) {
      return '<a class="btn btn-small" href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(t(f.label)) + "</a>";
    });
    if (files.length) body += '<div class="links" style="margin:0 0 32px">' + files.join("") + "</div>";
    if (T.onRequest) body += '<p class="on-request">' + esc(t(T.onRequest.text)) + "<br><b>" + esc(T.onRequest.name) + "</b>, " + esc(t(T.onRequest.role)) +
      ': <a href="mailto:' + esc(T.onRequest.email) + '">' + esc(T.onRequest.email) + "</a></p>";
    body += '<h3 class="sub">' + esc(x.minimum) + '</h3><dl class="reqs">' + T.minimum.map(function (m) {
      return "<div><dt>" + esc(t(m.label)) + "</dt><dd>" + esc(t(m.text)) + "</dd></div>";
    }).join("") + '</dl><p class="setup">' + esc(t(T.setup)) + "</p>";
    return '<section class="sec sec-soft" id="technical"><div class="in"><h2>' + esc(x.nav.technical) + "</h2>" + body + notes(T.notes) + "</div></section>";
  }

  function contacts() {
    var C = E.contacts;
    var people = C.people.map(function (p) {
      return '<li><span class="role">' + esc(t(p.role)) + '</span><span class="pname">' + esc(p.name) + "</span>" +
        '<a href="mailto:' + esc(p.email) + '">' + esc(p.email) + "</a></li>";
    }).join("");
    var socials = C.socials.map(function (s) {
      return '<a class="btn btn-line btn-small" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>";
    }).join("");
    return '<section class="sec sec-purple on-dark" id="contacts"><div class="in"><h2>' + esc(u().nav.contacts) + '</h2><ul class="people">' + people + "</ul>" +
      '<h3 class="sub">' + esc(u().socials) + '</h3><div class="links" style="margin-top:0">' + socials + "</div>" + notes(C.notes) + "</div></section>";
  }

  function foot() {
    var x = u();
    return "<p>© " + new Date(E.updated).getFullYear() + " " + esc(E.artist) + ". " + esc(x.footRights) + "</p>" +
      "<p>" + esc(x.footUpdated) + ": " + fmtDate(E.updated) + (E.review ? ". " + esc(x.footDraft) : "") + "</p>";
  }

  /* ---------- Desenhar e ligar eventos ---------- */
  function render() {
    document.documentElement.lang = state.lang === "pt" ? "pt-PT" : "en";
    document.body.classList.toggle("review", state.review);
    document.getElementById("bar").innerHTML = bar();
    document.getElementById("main").innerHTML = hero() + pitch() + bios() + music() + video() + photos() + press() + live() + technical() + contacts();
    document.getElementById("foot").innerHTML = foot();
    wireThumbs();
  }
  function keepScroll(fn) { var y = window.scrollY; fn(); try { window.scrollTo({ top: y, behavior: "instant" }); } catch (e) { window.scrollTo(0, y); } }

  function wireThumbs() {
    Array.prototype.forEach.call(document.querySelectorAll(".yt img"), function (img) {
      var id = img.parentNode.getAttribute("data-yt");
      img.addEventListener("load", function () {
        // o YouTube devolve uma imagem cinzenta de 120 px quando não existe a versão grande
        if (img.naturalWidth <= 120 && img.src.indexOf("maxresdefault") > -1) img.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
      });
      img.addEventListener("error", function () { img.parentNode.classList.add("no-thumb"); img.remove(); });
    });
  }

  function playVideo(btn) {
    // sem miniatura (pré-visualização em moldura): abre no YouTube em vez de embutir
    if (framed || btn.classList.contains("no-thumb")) { window.open(btn.getAttribute("data-url"), "_blank", "noopener"); return; }
    var f = document.createElement("iframe");
    f.className = "yt-frame";
    f.title = btn.getAttribute("aria-label");
    f.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    var start = +btn.getAttribute("data-start") || 0;
    f.src = "https://www.youtube-nocookie.com/embed/" + btn.getAttribute("data-yt") + "?autoplay=1&rel=0" + (start ? "&start=" + start : "");
    btn.replaceWith(f);
  }

  var lb = document.getElementById("lightbox"), lbIndex = 0;
  function showPhoto(i) {
    lbIndex = (i + allPhotos.length) % allPhotos.length;
    var p = allPhotos[lbIndex];
    var img = document.getElementById("lb-img");
    img.src = photoSrc(p.key, "lg"); img.alt = t(p.name);
    document.getElementById("lb-cap").innerHTML = esc(t(p.name)) + (p.credit ? " · " + esc(u().credit) + ": " + esc(p.credit) : "") +
      (p.drive ? ' <a href="' + driveView(p.drive) + '" target="_blank" rel="noopener">' + esc(u().download) + "</a>" : "");
    if (!lb.open) { if (lb.showModal) lb.showModal(); else lb.setAttribute("open", ""); }
  }
  function closeLb() { if (lb.close) lb.close(); else lb.removeAttribute("open"); }

  function copyBio() {
    var cur = E.bios.versions.filter(function (v) { return v.id === state.bio; })[0];
    var text = (cur.text[state.lang] || cur.text.en).join("\n\n");
    var status = document.getElementById("copy-status");
    function ok() { status.textContent = u().copied; }
    function fail() {
      var panel = document.getElementById("bio-panel"), r = document.createRange();
      r.selectNodeContents(panel);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      status.textContent = u().copyFail;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fail);
      else fail();
    } catch (e) { fail(); }
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-lang],[data-bio],[data-album],[data-yt],[data-photo],#notes-toggle,#copy-bio,#lb-close,#lb-prev,#lb-next");
    if (!el) { if (ev.target === lb) closeLb(); return; }
    if (el.hasAttribute("data-lang")) { state.lang = el.getAttribute("data-lang"); keepScroll(render); }
    else if (el.hasAttribute("data-bio")) { state.bio = el.getAttribute("data-bio"); keepScroll(render); document.getElementById("tab-" + state.bio).focus({ preventScroll: true }); }
    else if (el.hasAttribute("data-album")) { state.album = +el.getAttribute("data-album"); keepScroll(render); }
    else if (el.hasAttribute("data-yt")) playVideo(el);
    else if (el.hasAttribute("data-photo")) showPhoto(+el.getAttribute("data-photo"));
    else if (el.id === "notes-toggle") { state.review = !state.review; document.body.classList.toggle("review", state.review); el.setAttribute("aria-pressed", state.review); }
    else if (el.id === "copy-bio") copyBio();
    else if (el.id === "lb-close") closeLb();
    else if (el.id === "lb-prev") showPhoto(lbIndex - 1);
    else if (el.id === "lb-next") showPhoto(lbIndex + 1);
  });
  document.addEventListener("keydown", function (ev) {
    if (lb.open) {
      if (ev.key === "ArrowLeft") showPhoto(lbIndex - 1);
      if (ev.key === "ArrowRight") showPhoto(lbIndex + 1);
      return;
    }
    var tab = ev.target.closest && ev.target.closest(".tab");
    if (tab && (ev.key === "ArrowLeft" || ev.key === "ArrowRight")) {
      var ids = E.bios.versions.map(function (v) { return v.id; });
      var i = ids.indexOf(state.bio) + (ev.key === "ArrowRight" ? 1 : -1);
      state.bio = ids[(i + ids.length) % ids.length];
      keepScroll(render);
      document.getElementById("tab-" + state.bio).focus({ preventScroll: true });
    }
  });

  render();
  if (location.hash && location.hash.length > 1) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
