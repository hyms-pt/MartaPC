/* Marta Pereira da Costa — EPK. Desenha a página a partir de content.js. */
(function () {
  "use strict";
  var E = window.EPK;
  var state = { lang: "en", bio: "short", review: !!E.review && E.reviewOpen !== false };
  // Dentro de uma pré-visualização em moldura (ex.: artefacto do Claude) os players externos são bloqueados.
  var framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }

  var UI = {
    en: {
      kit: "Electronic press kit",
      nav: { pitch: "Pitch", bio: "Biography", music: "Music", video: "Video", photos: "Photography", press: "Press", live: "Live", technical: "Technical rider", contacts: "Contacts" },
      watch: "Watch live", listen: "Listen", contact: "Contacts",
      photoBy: "Photo", notesBtn: "Review notes", notesTitle: "Por confirmar com a Marta",
      words: "words", copy: "Copy this bio", copied: "Copied", copyFail: "Select the text and copy it",
      lineup: "Line-up",
      album: "Album", feat: "feat.", cover: "Cover photo", openSpotify: "Open in Spotify",
      single: "Current single", next: "Next release", credits: "Credits",
      vLive: "Live", vClips: "Music videos", vSession: "Short session or excerpt",
      onYouTube: "Watch on YouTube", play: "Play",
      pressPhotos: "Press photos", morePhotos: "More photos", download: "Download original", downloadAll: "Download all photos",
      credit: "Credit", open: "Enlarge",
      articles: "Articles", latest: "Latest articles", reviews: "Reviews", by: "by", read: "Read the article",
      formats: "Available formats", thFormat: "Format", thLineup: "Line-up", thDuration: "Duration", thVenue: "Ideal venue",
      dates: "Dates", thDate: "Date", thHall: "Venue", thCity: "City",
      rider: "Technical rider", hospitality: "Hospitality rider", minimum: "Minimum requirements", setup: "Set-up and soundcheck",
      socials: "Social media",
      footRights: "All rights reserved. Photographs remain the property of their authors and must be credited.",
      footUpdated: "Last updated", footDraft: "Draft for approval. This page is not listed in search engines."
    },
    pt: {
      kit: "Electronic press kit",
      nav: { pitch: "Pitch", bio: "Biografia", music: "Música", video: "Vídeo", photos: "Fotografia", press: "Imprensa", live: "Ao vivo", technical: "Ficha técnica", contacts: "Contactos" },
      watch: "Ver ao vivo", listen: "Ouvir", contact: "Contactos",
      photoBy: "Fotografia", notesBtn: "Notas de revisão", notesTitle: "Por confirmar com a Marta",
      words: "palavras", copy: "Copiar esta bio", copied: "Copiada", copyFail: "Seleciona o texto e copia",
      lineup: "Formação",
      album: "Álbum", feat: "feat.", cover: "Fotografia da capa", openSpotify: "Abrir no Spotify",
      single: "Single atual", next: "Próximo lançamento", credits: "Créditos",
      vLive: "Ao vivo", vClips: "Videoclipes", vSession: "Sessão curta ou excerto",
      onYouTube: "Ver no YouTube", play: "Reproduzir",
      pressPhotos: "Fotografias de imprensa", morePhotos: "Mais fotografias", download: "Descarregar original", downloadAll: "Descarregar todas as fotografias",
      credit: "Crédito", open: "Ampliar",
      articles: "Artigos", latest: "Últimos artigos", reviews: "Reviews", by: "por", read: "Ler o artigo",
      formats: "Formatos disponíveis", thFormat: "Formato", thLineup: "Formação", thDuration: "Duração", thVenue: "Sala ideal",
      dates: "Datas", thDate: "Data", thHall: "Sala", thCity: "Cidade",
      rider: "Rider técnico", hospitality: "Rider de hospitalidade", minimum: "Necessidades mínimas", setup: "Tempo de montagem e soundcheck",
      socials: "Redes",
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
  function notes(list) {
    if (!list || !list.length) return "";
    return '<aside class="note"><strong>' + esc(u().notesTitle) + "</strong><ul>" +
      list.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul></aside>";
  }
  function countNotes() {
    var n = 0;
    Object.keys(E).forEach(function (k) { if (E[k] && E[k].notes) n += E[k].notes.length; });
    return n;
  }
  function section(id, cls, title, body) {
    return '<section class="sec ' + cls + '" id="' + id + '"><div class="sec-inner">' +
      '<div class="sec-head"><h2>' + esc(title) + "</h2></div>" +
      '<div class="sec-body">' + body + "</div></div></section>";
  }
  function photoSrc(key, size) { return "/assets/photos/" + key + "-" + size + ".jpg"; }
  function driveView(id) { return "https://drive.google.com/file/d/" + id + "/view"; }

  /* ---------- Blocos ---------- */
  function bar() {
    var n = u().nav;
    var links = Object.keys(n).map(function (k) { return '<a href="#' + k + '">' + esc(n[k]) + "</a>"; }).join("");
    var tools = '<div class="seg" role="group" aria-label="Language">' +
      '<button type="button" data-lang="en" aria-pressed="' + (state.lang === "en") + '">EN</button>' +
      '<button type="button" data-lang="pt" aria-pressed="' + (state.lang === "pt") + '">PT</button></div>';
    if (E.review) {
      tools += '<button type="button" class="notes-toggle" id="notes-toggle" aria-pressed="' + state.review + '">' +
        "<span>" + esc(u().notesBtn) + " </span>(" + countNotes() + ")</button>";
    }
    return '<a class="bar-name" href="#top">' + esc(E.artist) + "</a>" +
      '<nav class="bar-nav" aria-label="Sections">' + links + "</nav>" +
      '<div class="bar-tools">' + tools + "</div>";
  }

  function hero() {
    var parts = ["Marta", "Pereira", "da Costa"];
    return '<section class="hero" id="top">' +
      '<div class="hero-text">' +
      "<h1>" + parts.map(function (p) { return "<span>" + esc(p) + "</span>"; }).join("") + "</h1>" +
      '<p class="hero-tag">' + esc(t(E.hero.tagline)) + "</p>" +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="#video">' + esc(u().watch) + "</a>" +
      '<a class="btn" href="#music">' + esc(u().listen) + "</a>" +
      '<a class="btn" href="#contacts">' + esc(u().contact) + "</a></div>" +
      notes(E.hero.notes) +
      "</div>" +
      '<div class="hero-photo"><img src="' + photoSrc(E.hero.photo, "lg") + '" alt="Marta Pereira da Costa seated at a wooden table with her Portuguese guitar" fetchpriority="high">' +
      '<span class="credit">' + esc(u().photoBy) + ": " + esc(E.hero.credit) + "</span></div>" +
      "</section>";
  }

  function pitch() {
    return section("pitch", "sec-pitch", u().nav.pitch, '<p class="pitch">' + esc(t(E.pitch)) + "</p>" + notes(E.pitch.notes));
  }

  function bios() {
    var B = E.bios;
    var tabs = B.versions.map(function (v) {
      var on = v.id === state.bio;
      return '<button type="button" class="tab" role="tab" id="tab-' + v.id + '" data-bio="' + v.id + '" aria-selected="' + on +
        '" aria-controls="bio-panel" tabindex="' + (on ? 0 : -1) + '"><b>' + esc(t(v.label)) + " · " + v.words + " " + esc(u().words) +
        "</b><small>" + esc(t(v.use)) + "</small></button>";
    }).join("");
    var cur = B.versions.filter(function (v) { return v.id === state.bio; })[0];
    var text = (cur.text[state.lang] || cur.text.en).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    var quote = '<blockquote class="quote"><p>“' + esc(t(B.quote)) + '”</p><cite>' + esc(E.artist) + "</cite></blockquote>";
    var members = E.lineup.members.map(function (m) {
      var bio = t(m.bio);
      return "<li><div><h3>" + esc(m.name) + '</h3><p class="inst">' + esc(t(m.instrument)) + "</p></div>" +
        '<div class="who">' + (bio ? "<p>" + esc(bio) + "</p>" : "") + "</div></li>";
    }).join("");
    var body = '<div class="block"><div class="tabs" role="tablist" aria-label="' + esc(u().nav.bio) + '">' + tabs + "</div>" +
      '<div class="bio-text" id="bio-panel" role="tabpanel" aria-labelledby="tab-' + cur.id + '">' + text + "</div>" +
      '<div class="bio-tools"><button type="button" class="btn btn-dark btn-small" id="copy-bio">' + esc(u().copy) + "</button>" +
      '<span class="copied" id="copy-status" role="status"></span></div>' +
      quote + notes(B.notes) + "</div>" +
      '<div class="block"><p class="sub">' + esc(u().lineup) + '</p><ul class="lineup">' + members + "</ul>" + notes(E.lineup.notes) + "</div>";
    return section("bio", "", u().nav.bio, body);
  }

  function music() {
    var M = E.music;
    var links = E.listen.links.filter(function (l) { return l.url; }).map(function (l) {
      return '<a class="btn btn-small" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
    }).join("");
    var facts = (M.facts || []).map(function (f) {
      return "<dt>" + esc(t(f.label)) + "</dt><dd>" + esc(t(f.value)) + "</dd>";
    }).join("");
    var albumUrl = "https://open.spotify.com/album/" + M.spotifyAlbumId;
    var player = framed
      ? '<p class="embed"><a class="btn btn-primary" href="' + albumUrl + '" target="_blank" rel="noopener">' + esc(u().openSpotify) + "</a></p>"
      : '<div class="embed"><iframe title="Spotify: ' + esc(M.album.title) + '" src="https://open.spotify.com/embed/album/' + M.spotifyAlbumId +
        '" height="352" loading="lazy" allow="encrypted-media; clipboard-write; fullscreen; picture-in-picture"></iframe></div>';
    var body = '<div class="music"><figure><img src="' + photoSrc(M.cover, "lg") + '" alt="' + esc(M.album.title) + ' album cover" loading="lazy" width="1080" height="1080">' +
      "<figcaption>" + esc(u().cover) + ": " + esc(M.coverCredit) + "</figcaption></figure>" +
      "<div><h3>" + esc(M.album.title) + '</h3><p class="meta">' + esc(u().album) + ", " + M.album.year + " · " + esc(u().feat) + " " + esc(M.album.feat) + "</p>" +
      '<div class="links">' + links + "</div>" + player +
      (facts ? '<dl class="facts">' + facts + "</dl>" : "") + "</div></div>" +
      notes(E.listen.notes.concat(M.notes));
    return section("music", "sec-dark", u().nav.music, body);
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
    var body = '<div class="block"><p class="sub">' + esc(u().vLive) + '</p><div class="vlive">' + V.live.map(ytCard).join("") + "</div></div>" +
      '<div class="block"><p class="sub">' + esc(u().vClips) + '</p><div class="vgrid">' + V.clips.map(ytCard).join("") + "</div></div>" +
      '<div class="block"><p class="sub">' + esc(u().vSession) + '</p><div class="vgrid one">' + V.session.map(ytCard).join("") + "</div></div>" +
      notes(V.notes);
    return section("video", "sec-dark", u().nav.video, body);
  }

  var allPhotos = [];
  function photoFig(p) {
    var i = allPhotos.push(p) - 1;
    var meta = [];
    if (p.format) meta.push(esc(t(p.format)));
    if (p.credit) meta.push(esc(u().credit) + ": " + esc(p.credit));
    return '<figure class="ph"><button type="button" data-photo="' + i + '" aria-label="' + esc(u().open) + ": " + esc(t(p.name)) + '">' +
      '<img src="' + photoSrc(p.key, "sm") + '" alt="' + esc(t(p.name)) + '" loading="lazy" width="' + p.w + '" height="' + p.h + '"></button>' +
      '<figcaption><span class="ph-name">' + esc(t(p.name)) + "</span>" + (meta.length ? meta.join(" · ") + "<br>" : "") +
      '<a href="' + driveView(p.drive) + '" target="_blank" rel="noopener">' + esc(u().download) + "</a></figcaption></figure>";
  }
  function photos() {
    var P = E.photos;
    allPhotos = [];
    var body = '<div class="block"><p class="sub">' + esc(u().pressPhotos) + '</p><div class="pgrid cols-3">' + P.press.map(photoFig).join("") + "</div></div>" +
      '<div class="block"><p class="sub">' + esc(u().morePhotos) + '</p><div class="pgrid cols-4">' + P.more.map(photoFig).join("") + "</div>" +
      '<p class="dl-all"><a class="btn btn-primary" href="' + esc(P.folder) + '" target="_blank" rel="noopener">' + esc(u().downloadAll) + "</a></p></div>" +
      notes(P.notes);
    return section("photos", "sec-dark", u().nav.photos, body);
  }

  function article(a) {
    return '<li><a href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.title) + "</a>" +
      "<p>" + esc(a.outlet) + " (" + esc(t(a.country)) + "), " + esc(u().by) + " " + esc(a.author) + ", " + fmtDate(a.date) + "</p></li>";
  }
  function press() {
    var P = E.press;
    var reviews = P.reviews.map(function (r) {
      var src = esc(r.source) + ", " + esc(t(r.country)) + (r.year ? ", " + r.year : "");
      if (r.url) src = '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + src + "</a>";
      return '<blockquote class="pq"><p>“' + esc(r.quote) + '”</p><footer>' + src + "</footer></blockquote>";
    }).join("");
    var body = '<div class="block"><p class="sub">' + esc(u().articles) + '</p><ul class="articles">' + P.featured.map(article).join("") + "</ul></div>" +
      '<div class="block"><p class="sub">' + esc(u().latest) + '</p><ul class="articles">' + P.latest.map(article).join("") + "</ul></div>" +
      '<div class="block"><p class="sub">' + esc(u().reviews) + '</p><div class="reviews">' + reviews + "</div></div>" +
      notes(P.notes);
    return section("press", "", u().nav.press, body);
  }

  function live() {
    var L = E.live, x = u();
    var rows = L.formats.map(function (f) {
      return '<tr><td class="fmt">' + esc(t(f.format)) + '</td><td data-l="' + esc(x.thLineup) + '">' + esc(t(f.lineup)) +
        '</td><td class="nowrap" data-l="' + esc(x.thDuration) + '">' + esc(f.duration) + '</td><td data-l="' + esc(x.thVenue) + '">' + esc(t(f.venue)) + "</td></tr>";
    }).join("");
    var body = '<div class="block"><p class="sub">' + esc(x.formats) + '</p><div class="table-wrap"><table class="stack"><thead><tr><th>' +
      esc(x.thFormat) + "</th><th>" + esc(x.thLineup) + "</th><th>" + esc(x.thDuration) + "</th><th>" + esc(x.thVenue) + "</th></tr></thead><tbody>" + rows + "</tbody></table></div></div>";
    if (L.dates.length) {
      var d = L.dates.map(function (r) {
        return '<tr><td class="nowrap" data-l="' + esc(x.thDate) + '">' + fmtDate(r.date) + '</td><td data-l="' + esc(x.thHall) + '">' + esc(r.venue) +
          '</td><td data-l="' + esc(x.thCity) + '">' + esc(r.city) + (r.country ? ", " + esc(r.country) : "") + "</td></tr>";
      }).join("");
      body += '<div class="block"><p class="sub">' + esc(x.dates) + '</p><div class="table-wrap"><table class="stack"><thead><tr><th>' +
        esc(x.thDate) + "</th><th>" + esc(x.thHall) + "</th><th>" + esc(x.thCity) + "</th></tr></thead><tbody>" + d + "</tbody></table></div></div>";
    }
    return section("live", "sec-soft", u().nav.live, body + notes(L.notes));
  }

  function technical() {
    var T = E.tech, x = u(), body = "";
    var files = T.riderFiles.map(function (f) {
      return '<a class="btn btn-dark btn-small" href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(t(f.label)) + "</a>";
    });
    if (T.hospitalityFile) files.push('<a class="btn btn-dark btn-small" href="' + esc(T.hospitalityFile.url) + '" target="_blank" rel="noopener">' + esc(x.hospitality) + "</a>");
    if (files.length) body += '<div class="block"><p class="sub">' + esc(x.rider) + '</p><div class="links">' + files.join("") + "</div></div>";
    if (T.onRequest) body += '<div class="block"><p class="sub">' + esc(x.rider) + '</p><p class="measure">' + esc(t(T.onRequest.text)) + " " +
      esc(T.onRequest.name) + ", " + esc(t(T.onRequest.role)) + ': <a href="mailto:' + esc(T.onRequest.email) + '">' + esc(T.onRequest.email) + "</a></p></div>";
    body += '<div class="block"><p class="sub">' + esc(x.minimum) + '</p><dl class="reqs">' + T.minimum.map(function (m) {
      return "<div><dt>" + esc(t(m.label)) + "</dt><dd>" + esc(t(m.text)) + "</dd></div>";
    }).join("") + "</dl></div>";
    body += '<div class="block"><p class="sub">' + esc(x.setup) + '</p><p class="measure">' + esc(t(T.setup)) + "</p></div>";
    return section("technical", "", u().nav.technical, body + notes(T.notes));
  }

  function contacts() {
    var C = E.contacts;
    var people = C.people.map(function (p) {
      return '<li><span class="role">' + esc(t(p.role)) + '</span><span class="pname">' + esc(p.name) + "</span>" +
        '<a href="mailto:' + esc(p.email) + '">' + esc(p.email) + "</a></li>";
    }).join("");
    var socials = C.socials.map(function (s) {
      return '<a class="btn btn-small" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>";
    }).join("");
    var body = '<div class="block"><ul class="people">' + people + "</ul></div>" +
      '<div class="block"><p class="sub" style="color:#cfe0d4">' + esc(u().socials) + '</p><div class="socials">' + socials + "</div></div>" + notes(C.notes);
    return section("contacts", "sec-green", u().nav.contacts, body);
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
      ' <a href="' + driveView(p.drive) + '" target="_blank" rel="noopener">' + esc(u().download) + "</a>";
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
    var el = ev.target.closest("[data-lang],[data-bio],[data-yt],[data-photo],#notes-toggle,#copy-bio,#lb-close,#lb-prev,#lb-next");
    if (!el) { if (ev.target === lb) closeLb(); return; }
    if (el.hasAttribute("data-lang")) { state.lang = el.getAttribute("data-lang"); render(); }
    else if (el.hasAttribute("data-bio")) { state.bio = el.getAttribute("data-bio"); var y = window.scrollY; render(); window.scrollTo(0, y); document.getElementById("tab-" + state.bio).focus({ preventScroll: true }); }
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
      var y = window.scrollY; render(); window.scrollTo(0, y);
      document.getElementById("tab-" + state.bio).focus({ preventScroll: true });
    }
  });

  render();
  if (location.hash && location.hash.length > 1) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
