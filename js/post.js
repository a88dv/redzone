/* Redzone — renderizado de un artículo (post.html?id=...) */
(function () {
  var posts = window.REDZONE_POSTS || [];
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');
  var idx = posts.findIndex(function (p) { return p.id === id; });
  var root = document.getElementById('post-root');
  if (!root) return;

  var ICONS = {
    gaming: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="m8 21 4-4 4 4"/>',
    tech: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    anime: '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
    deportes: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    fitness: '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>',
    lifestyle: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function fmtDate(iso) {
    var d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function setMeta(sel, attr, val) {
    var m = document.querySelector(sel);
    if (m) m.setAttribute(attr, val);
  }

  if (idx === -1) {
    document.title = 'Artículo no encontrado - Redzone';
    var nf = el('div', 'not-found container');
    nf.appendChild(el('h1', null, 'Artículo no encontrado'));
    nf.appendChild(el('p', null, 'El artículo que buscas no existe o fue movido.'));
    var back = el('a', 'btn-primary', 'Ver todos los artículos');
    back.href = 'blog.html';
    nf.appendChild(back);
    root.appendChild(nf);
    return;
  }

  var post = posts[idx];
  document.title = post.title + ' - Redzone';
  setMeta('meta[name="description"]', 'content', post.excerpt);
  setMeta('meta[property="og:title"]', 'content', post.title);
  setMeta('meta[property="og:description"]', 'content', post.excerpt);
  setMeta('link[rel="canonical"]', 'href', 'https://a88dv.github.io/redzone/post.html?id=' + post.id);
  setMeta('meta[property="og:url"]', 'content', 'https://a88dv.github.io/redzone/post.html?id=' + post.id);

  /* Cabecera */
  var hero = el('header', 'post-hero');
  var c = el('div', 'container narrow');
  var bc = el('nav', 'breadcrumb');
  bc.setAttribute('aria-label', 'Migas de pan');
  [['Inicio', 'index.html'], ['Blog', 'blog.html'], [post.catLabel, 'blog.html?cat=' + post.cat]].forEach(function (x, i) {
    if (i) bc.appendChild(el('span', null, '/'));
    var a = el('a', null, x[0]); a.href = x[1]; bc.appendChild(a);
  });
  c.appendChild(bc);
  c.appendChild(el('span', 'post-tag', post.catLabel));
  c.appendChild(el('h1', null, post.title));
  c.appendChild(el('p', 'post-lead', post.excerpt));
  var meta = el('div', 'post-meta-line');
  var who = el('div', 'who');
  who.appendChild(el('div', 'post-avatar', 'R'));
  who.appendChild(el('span', null, 'Redzone'));
  meta.appendChild(who);
  meta.appendChild(el('span', null, fmtDate(post.date)));
  meta.appendChild(el('span', null, post.min + ' min de lectura'));
  c.appendChild(meta);
  var cover = el('div', 'post-cover post-img-placeholder ' + post.cat);
  cover.setAttribute('aria-hidden', 'true');
  cover.innerHTML = '<svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1">' + ICONS[post.cat] + '</svg>';
  c.appendChild(cover);
  hero.appendChild(c);
  root.appendChild(hero);

  /* Cuerpo */
  var sec = el('section');
  var body = el('div', 'container narrow');
  var art = el('article', 'article-body');
  post.body.forEach(function (s) {
    art.appendChild(el('h2', null, s.h));
    s.p.forEach(function (t) { art.appendChild(el('p', null, t)); });
  });
  body.appendChild(art);

  /* Compartir */
  var share = el('div', 'share-row');
  share.appendChild(el('span', null, '¿Te gustó? Compártelo:'));
  var copy = el('button', null, 'Copiar enlace');
  copy.type = 'button';
  copy.addEventListener('click', function () {
    var done = function () { copy.textContent = '¡Enlace copiado!'; setTimeout(function () { copy.textContent = 'Copiar enlace'; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).then(done, done); else done();
  });
  share.appendChild(copy);
  var wa = el('a', null, 'WhatsApp');
  wa.href = 'https://wa.me/?text=' + encodeURIComponent(post.title + ' ' + window.location.href);
  wa.target = '_blank'; wa.rel = 'noopener';
  share.appendChild(wa);
  body.appendChild(share);

  /* Anterior / siguiente */
  var nav = el('nav', 'post-nav');
  nav.setAttribute('aria-label', 'Navegación entre artículos');
  var prev = posts[(idx - 1 + posts.length) % posts.length];
  var next = posts[(idx + 1) % posts.length];
  [[prev, 'prev', '← Anterior'], [next, 'next', 'Siguiente →']].forEach(function (x) {
    var a = el('a', x[1]); a.href = 'post.html?id=' + x[0].id;
    a.appendChild(el('small', null, x[2]));
    a.appendChild(el('span', null, x[0].title));
    nav.appendChild(a);
  });
  body.appendChild(nav);
  sec.appendChild(body);
  root.appendChild(sec);

  /* Relacionados: misma categoría primero, luego el resto */
  var rel = posts.filter(function (p) { return p.id !== post.id && p.cat === post.cat; });
  posts.forEach(function (p) { if (p.id !== post.id && rel.indexOf(p) === -1) rel.push(p); });
  rel = rel.slice(0, 3);
  var rs = el('section', 'related');
  var rc = el('div', 'container');
  rc.appendChild(el('h2', null, 'Artículos relacionados'));
  var grid = el('div', 'related-grid');
  rel.forEach(function (p) {
    var card = el('article', 'post-card');
    var img = el('div', 'post-img');
    var ph = el('div', 'post-img-placeholder ' + p.cat);
    ph.innerHTML = '<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5">' + ICONS[p.cat] + '</svg>';
    img.appendChild(ph); card.appendChild(img);
    var b = el('div', 'post-body');
    b.appendChild(el('span', 'post-tag', p.catLabel));
    var h = el('h3', 'post-title');
    var a = el('a', null, p.title); a.href = 'post.html?id=' + p.id; h.appendChild(a);
    b.appendChild(h);
    b.appendChild(el('p', 'post-excerpt', p.excerpt));
    var m = el('div', 'post-meta'); m.appendChild(el('span', null, p.min + ' min'));
    b.appendChild(m);
    card.appendChild(b); grid.appendChild(card);
  });
  rc.appendChild(grid); rs.appendChild(rc);
  root.appendChild(rs);

  /* Barra de progreso de lectura */
  var bar = document.querySelector('.read-progress');
  if (bar) {
    var upd = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0) + '%';
    };
    window.addEventListener('scroll', upd, { passive: true });
    upd();
  }
})();
