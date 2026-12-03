/* =========================================================
   ECLIPSE VALLEY STORE — lógica da loja
   ========================================================= */
(function () {
  const P = window.EV_PRODUCTS;
  const C = window.EV_CATEGORIES;
  const L = window.EV_LINKS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const byId = id => P.find(p => p.id === id);
  const catOf = id => C.find(c => c.id === id) || { label: '', icon: 'bag' };
  const num = v => parseFloat(String(v).replace('.', '').replace(',', '.'));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PAGE = document.body.dataset.page || (document.body.dataset.product ? 'product' : 'home');
  const isHome = PAGE === 'home';
  const home = isHome ? '' : 'index.html';
  const YEAR = new Date().getFullYear();

  const sv = d => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    search: sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
    user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>'),
    discord: '<svg class="i" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.6 5.3A16.5 16.5 0 0015.5 4l-.5 1a15 15 0 00-6 0l-.5-1a16.5 16.5 0 00-4.1 1.3C1.8 9.2 1.1 13 1.4 16.7a16.6 16.6 0 005 2.5l1.1-1.7a10.7 10.7 0 01-1.7-.8l.4-.3a11.8 11.8 0 0011.6 0l.4.3-1.7.8 1.1 1.7a16.6 16.6 0 005-2.5c.4-4.3-.7-8-3-11.4zM8.5 14.5c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm7 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg>',
    eye: sv('<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>'),
    cart: sv('<path d="M3 4h2l2.4 11.2a2 2 0 002 1.6h8.2a2 2 0 002-1.5L21 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>'),
    bolt: sv('<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>'),
    shield: sv('<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/>'),
    pix: sv('<path d="M12 2l4.5 4.5L12 11 7.5 6.5 12 2zM12 13l4.5 4.5L12 22l-4.5-4.5L12 13zM2 12l4.5-4.5L11 12l-4.5 4.5L2 12zM13 12l4.5-4.5L22 12l-4.5 4.5L13 12z"/>'),
    chat: sv('<path d="M21 12a8 8 0 01-11.6 7.1L3 21l1.9-6.4A8 8 0 1121 12z"/>'),
    lock: sv('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>'),
    arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    up: sv('<path d="M12 19V5M6 11l6-6 6 6"/>'),
    cookie: sv('<path d="M21 12a9 9 0 11-9-9 4 4 0 004 4 4 4 0 005 5z"/><circle cx="8.5" cy="10.5" r="1"/><circle cx="14" cy="15" r="1"/><circle cx="9" cy="16" r="1"/>'),
    crown: sv('<path d="M3 7l4 4 5-7 5 7 4-4-2 12H5L3 7z"/>'),
    home: sv('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
    car: sv('<path d="M5 16H3v-4l2-5h12l3 5h1v4h-2"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/><path d="M9.5 16.5h5M5 11h15"/>'),
    bag: sv('<path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>')
  };

  const priceHTML = v => `<span class="price"><span class="cur">R$</span>${v}</span>`;
  const imgHTML = (p, lazy = true) => `<img src="${p.img}" alt="${esc(p.name)}"${lazy ? ' loading="lazy"' : ''}${p.fit === 'contain' ? ' class="contain"' : ''}>`;

  /* ---------- Armazenamento ---------- */
  const store = {
    get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const getUser = () => store.get('eclipseUser');

  /* ---------- Toast ---------- */
  function toast(msg, type = 'ok') {
    let w = $('.toast-wrap');
    if (!w) { w = document.createElement('div'); w.className = 'toast-wrap'; w.setAttribute('role', 'status'); document.body.appendChild(w); }
    const t = document.createElement('div');
    t.className = 'toast ' + type; t.textContent = msg; w.appendChild(t);
    setTimeout(() => t.remove(), 3400);
  }

  /* ---------- Layout compartilhado ---------- */
  function renderChrome() {
    const marquee = ['Pagamento via PIX', 'Entrega semi-automática', 'Suporte pelo Discord', 'Compra segura', 'Loja oficial Eclipse Valley'];
    const track = Array(4).fill(marquee).flat().map(t => `<span>${t}</span>`).join('');
    const counts = id => P.filter(p => p.category === id).length;
    const brand = `<a href="index.html" class="brand" aria-label="Eclipse Valley — início"><img src="img/logo.png" alt="" width="44" height="42"><span class="brand-name">ECLIPSE VALLEY<small>Loja oficial</small></span></a>`;

    $('#app-header').innerHTML = `
      <a href="#main" class="skip">Pular para o conteúdo</a>
      <div class="topbar" aria-hidden="true"><div class="topbar-track">${track}</div></div>
      <header class="header">
        <div class="container">
          <div class="header-row">
            ${brand}
            <form class="search" data-search role="search">
              ${ICON.search}
              <input type="search" placeholder="Buscar VIPs, carros, mansões..." aria-label="Buscar produtos">
            </form>
            <div class="header-actions">
              <a class="icon-btn" href="${L.discord}" target="_blank" rel="noopener" aria-label="Discord">${ICON.discord}<span class="lbl">Discord</span></a>
              <button class="icon-btn account" data-account>${ICON.user}<span class="lbl" id="accountLabel">Entrar</span></button>
            </div>
          </div>
          <div class="mobile-search">
            <form class="search" data-search role="search">
              ${ICON.search}
              <input type="search" placeholder="Buscar produtos..." aria-label="Buscar produtos">
            </form>
          </div>
        </div>
      </header>
      <nav class="catnav" aria-label="Categorias">
        <div class="container">
          <div class="catnav-row" id="catnav">
            <a href="${home}#loja" class="chip ${isHome ? 'active' : ''}" data-cat="all">${ICON.bag} Todos <span class="count">${P.length}</span></a>
            ${C.map(c => `<a href="${home}?cat=${c.id}#loja" class="chip" data-cat="${c.id}">${ICON[c.icon]} ${c.label} <span class="count">${counts(c.id)}</span></a>`).join('')}
          </div>
        </div>
      </nav>`;

    $('#app-footer').innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-about">
              ${brand}
              <p>VIPs, coins, veículos e imóveis exclusivos para elevar sua experiência dentro da cidade.</p>
              <div class="socials">
                <a href="${L.discord}" target="_blank" rel="noopener" aria-label="Discord da cidade">${ICON.discord}</a>
                <a href="${L.suporte}" target="_blank" rel="noopener" aria-label="Suporte">${ICON.chat}</a>
              </div>
            </div>
            <div>
              <h5>Loja</h5>
              <ul>${C.map(c => `<li><a href="${home}?cat=${c.id}#loja">${c.label}</a></li>`).join('')}</ul>
            </div>
            <div>
              <h5>Ajuda</h5>
              <ul>
                <li><a href="index.html#como-comprar">Como comprar</a></li>
                <li><a href="index.html#faq">Dúvidas frequentes</a></li>
                <li><a href="${L.suporte}" target="_blank" rel="noopener">Suporte</a></li>
                <li><button data-account>Meus dados</button></li>
              </ul>
            </div>
            <div>
              <h5>Legal</h5>
              <ul>
                <li><a href="termos.html">Termos de uso</a></li>
                <li><a href="reembolso.html">Política de reembolso</a></li>
                <li><a href="privacidade.html">Política de privacidade</a></li>
                <li><a href="cookies.html">Política de cookies</a></li>
                <li><button data-cookie-settings>Preferências de cookies</button></li>
              </ul>
            </div>
          </div>
          <p class="disclaimer">A Eclipse Valley Roleplay é um servidor independente e não possui afiliação com a Rockstar Games, Take-Two Interactive ou Cfx.re. Todos os produtos são itens virtuais de uso exclusivo dentro do servidor, sem valor monetário fora dele.</p>
          <div class="footer-bottom">
            <span>© ${YEAR} Eclipse Valley Roleplay. Todos os direitos reservados.</span>
            <div class="pay-badges"><span>PIX</span><span>PagSeguro</span></div>
          </div>
        </div>
      </footer>`;

    document.body.insertAdjacentHTML('beforeend', `
      <div class="modal" id="accountModal" role="dialog" aria-modal="true" aria-labelledby="accTitle">
        <div class="modal-box">
          <button class="modal-close" data-close aria-label="Fechar">×</button>
          <h2 id="accTitle">Seus <span class="gold">dados</span></h2>
          <p class="sub">Preencha antes de comprar. É com eles que a equipe entrega seu produto dentro da cidade.</p>
          <div class="alert"><span>⚠</span><div><strong>Atenção:</strong> caso o ID do game ou Discord estejam errados, os produtos podem ser entregues para outra pessoa e não haverá reembolso.</div></div>
          <form id="accountForm" novalidate>
            <div class="field"><label for="userName">Nome</label><input id="userName" autocomplete="name" placeholder="Nome verdadeiro" maxlength="60"></div>
            <div class="field"><label for="userDiscord">Discord</label><input id="userDiscord" placeholder="Ex: usuario ou usuario#0001" maxlength="40"></div>
            <div class="field"><label for="userGameId">ID do Game</label><input id="userGameId" inputmode="numeric" placeholder="Digite seu ID" maxlength="20"></div>
            <button class="btn btn-gold btn-block" type="submit">Salvar informações</button>
            <p class="form-note">Seus dados ficam salvos só neste navegador. Veja a <a href="privacidade.html">Política de privacidade</a>.</p>
          </form>
        </div>
      </div>
      <div class="modal" id="quickModal" role="dialog" aria-modal="true"><div class="modal-box wide"><button class="modal-close" data-close aria-label="Fechar">×</button><div id="quickBody"></div></div></div>
      <div class="modal" id="checkoutModal" role="dialog" aria-modal="true"><div class="modal-box"><button class="modal-close" data-close aria-label="Fechar">×</button><div id="checkoutBody"></div></div></div>
      <div class="cookie" id="cookieBanner" role="dialog" aria-label="Aviso de cookies">
        <h4>${ICON.cookie} Cookies e armazenamento</h4>
        <p>Usamos apenas armazenamento essencial para manter seus dados de entrega e o funcionamento da loja. Não usamos cookies de anúncios ou rastreamento. Saiba mais na <a href="cookies.html">Política de cookies</a>.</p>
        <div class="cookie-actions">
          <a href="cookies.html" class="btn btn-ghost">Saber mais</a>
          <button class="btn btn-gold" data-cookie-ok>Entendi</button>
        </div>
      </div>
      <button class="to-top" id="toTop" aria-label="Voltar ao topo">${ICON.up}</button>
    `);
  }

  /* ---------- Cookies ---------- */
  function initCookies() {
    if (!store.get('evCookieConsent')) setTimeout(() => $('#cookieBanner').classList.add('show'), 700);
  }
  function acceptCookies() {
    store.set('evCookieConsent', { essential: true, date: new Date().toISOString() });
    $('#cookieBanner').classList.remove('show');
  }

  /* ---------- Modais ---------- */
  let lastFocus = null;
  function openModal(id) { lastFocus = document.activeElement; $('#' + id).classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeModal(id) {
    $('#' + id).classList.remove('open');
    if (!$('.modal.open')) { document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  }

  let pendingBuy = null;

  function openAccount(afterId) {
    pendingBuy = afterId || null;
    const u = getUser() || {};
    $('#userName').value = u.name || '';
    $('#userDiscord').value = u.discord || '';
    $('#userGameId').value = u.gameId || '';
    $$('#accountForm input').forEach(i => i.classList.remove('invalid'));
    openModal('accountModal');
    setTimeout(() => $('#userName').focus(), 50);
  }

  function saveAccount(e) {
    e.preventDefault();
    const f = { name: $('#userName'), discord: $('#userDiscord'), gameId: $('#userGameId') };
    let ok = true;
    Object.values(f).forEach(i => { const bad = !i.value.trim(); i.classList.toggle('invalid', bad); if (bad) ok = false; });
    if (!ok) return toast('Preencha todos os campos.', 'err');
    store.set('eclipseUser', { name: f.name.value.trim(), discord: f.discord.value.trim(), gameId: f.gameId.value.trim() });
    updateAccountLabel();
    closeModal('accountModal');
    toast('Informações salvas com sucesso!');
    if (pendingBuy) { const id = pendingBuy; pendingBuy = null; openCheckout(id); }
  }

  function updateAccountLabel() {
    const u = getUser();
    const el = $('#accountLabel');
    if (el) el.textContent = u && u.name ? u.name.split(' ')[0] : 'Entrar';
  }

  /* ---------- Quick view ---------- */
  function openQuick(id) {
    const p = byId(id); if (!p) return;
    $('#quickBody').innerHTML = `
      <div class="qv">
        <div class="qv-media">${imgHTML(p, false)}</div>
        <div class="qv-body">
          <span class="pcard-cat">${catOf(p.category).label}</span>
          <h2>${p.name}</h2>
          <p class="desc">${p.desc}</p>
          <ul class="features">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
          <div class="price-box"><div><small>Valor no PIX</small>${priceHTML(p.price)}</div><span class="pix">PIX</span></div>
          <button class="btn btn-gold btn-block" data-buy="${p.id}">${ICON.cart} Comprar agora</button>
          <a class="btn btn-ghost btn-block" style="margin-top:8px" href="${p.page}">Ver página do produto ${ICON.arrow}</a>
        </div>
      </div>`;
    openModal('quickModal');
  }

  /* ---------- Checkout ---------- */
  function openCheckout(id) {
    const p = byId(id); if (!p) return;
    const u = getUser();
    if (!u || !u.name || !u.discord || !u.gameId) {
      closeModal('quickModal');
      toast('Preencha seus dados antes de comprar.', 'err');
      return openAccount(id);
    }
    closeModal('quickModal');
    $('#checkoutBody').innerHTML = `
      <h2>Finalizar <span class="gold">compra</span></h2>
      <p class="sub">Confira tudo antes de seguir para o pagamento.</p>
      <div class="co-item">${imgHTML(p, false)}<div><h4>${p.name}</h4>${priceHTML(p.price)}</div></div>
      <div class="co-user">
        <div class="co-user-head"><span>Entregar para</span><button data-edit-account="${p.id}">Editar</button></div>
        <dl><dt>Nome</dt><dd>${esc(u.name)}</dd><dt>Discord</dt><dd>${esc(u.discord)}</dd><dt>ID</dt><dd>${esc(u.gameId)}</dd></dl>
      </div>
      <div class="co-total"><span>Total</span>${priceHTML(p.price)}</div>
      <label class="check"><input type="checkbox" id="coData"><span>Confirmo que meu ID do game e Discord estão corretos.</span></label>
      <label class="check"><input type="checkbox" id="coTerms"><span>Li e aceito os <a href="termos.html" target="_blank">Termos de uso</a> e a <a href="reembolso.html" target="_blank">Política de reembolso</a>.</span></label>
      <button class="btn btn-gold btn-block" data-confirm="${p.id}" style="margin-top:6px">${ICON.lock} Ir para o pagamento</button>
      <p class="secure-note">${ICON.shield} ${p.link ? 'Pagamento processado pelo PagSeguro' : 'Pagamento via PIX pelo ticket no Discord'}</p>`;
    openModal('checkoutModal');
  }

  function confirmPurchase(id) {
    const p = byId(id); const u = getUser();
    if (!$('#coData').checked) return toast('Confirme que seus dados estão corretos.', 'err');
    if (!$('#coTerms').checked) return toast('Aceite os termos para continuar.', 'err');
    window.open(p.link || L.suporte, '_blank', 'noopener');
    if (!p.link) toast('Abra um ticket no Discord para receber a chave PIX deste produto.');
    fetch(L.webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        embeds: [{
          title: '🛒 Nova Compra',
          color: 13214285,
          fields: [
            { name: '👤 Nome', value: u.name, inline: false },
            { name: '💬 Discord', value: u.discord, inline: false },
            { name: '🆔 ID Game', value: u.gameId, inline: false },
            { name: '📦 Produto', value: p.name, inline: true },
            { name: '💰 Valor', value: 'R$ ' + p.price, inline: true }
          ],
          footer: { text: 'Eclipse Valley Store' },
          timestamp: new Date().toISOString()
        }]
      })
    }).catch(() => {});
    closeModal('checkoutModal');
    toast('Pagamento aberto em nova aba. Após pagar, aguarde a entrega!');
  }

  /* ---------- Card ---------- */
  function card(p) {
    return `
      <article class="pcard">
        <div class="pcard-media" data-quick="${p.id}" role="button" tabindex="0" aria-label="Ver rápido: ${esc(p.name)}">
          ${imgHTML(p)}
          <span class="badge">${p.badge}</span>
          ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
          <span class="quick">${ICON.eye} Ver rápido</span>
        </div>
        <div class="pcard-body">
          <span class="pcard-cat">${catOf(p.category).label}</span>
          <a href="${p.page}" class="pcard-name">${p.name}</a>
          <p class="pcard-desc">${p.short}</p>
          <div class="pcard-price">${priceHTML(p.price)}<span class="pix">no PIX</span></div>
          <div class="pcard-actions">
            <button class="btn btn-gold" data-buy="${p.id}">${ICON.cart} Comprar</button>
            <a class="btn btn-ghost" href="${p.page}" aria-label="Detalhes de ${esc(p.name)}">${ICON.eye}</a>
          </div>
        </div>
      </article>`;
  }

  /* ---------- Loja (home) ---------- */
  const state = { cat: 'all', q: '', sort: 'default' };

  function renderShop() {
    const box = $('#shopGrid'); if (!box) return;
    const q = state.q.trim().toLowerCase();
    let list = P.filter(p => (state.cat === 'all' || p.category === state.cat) &&
      (!q || (p.name + ' ' + p.short + ' ' + catOf(p.category).label + ' ' + p.badge).toLowerCase().includes(q)));
    if (state.sort === 'asc') list.sort((a, b) => num(a.price) - num(b.price));
    if (state.sort === 'desc') list.sort((a, b) => num(b.price) - num(a.price));

    const title = state.cat === 'all' ? 'Todos os produtos' : catOf(state.cat).label;
    $('#shopTitle').textContent = q ? `Resultados para “${state.q.trim()}”` : title;
    $('#shopCount').textContent = `${list.length} produto${list.length === 1 ? '' : 's'}`;

    if (!list.length) {
      box.innerHTML = `<div class="empty">Nenhum produto encontrado.<br><button class="btn btn-ghost btn-sm" style="margin-top:14px" data-reset>Ver todos os produtos</button></div>`;
      return;
    }
    if (state.cat === 'all' && !q && state.sort === 'default') {
      box.innerHTML = C.map(c => {
        const items = list.filter(p => p.category === c.id);
        if (!items.length) return '';
        return `<div class="cat-block" id="${c.id}"><div class="cat-head"><span class="ic">${ICON[c.icon]}</span><h3>${c.label}</h3><span class="line"></span><a href="?cat=${c.id}#loja" data-cat-link="${c.id}">Ver só ${c.label.toLowerCase()} →</a></div><div class="grid">${items.map(card).join('')}</div></div>`;
      }).join('');
    } else {
      box.innerHTML = `<div class="grid">${list.map(card).join('')}</div>`;
    }
  }

  function setCat(cat, scroll) {
    state.cat = cat;
    $$('#catnav .chip').forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
    renderShop();
    if (scroll) $('#loja').scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', cat === 'all' ? 'index.html#loja' : `?cat=${cat}#loja`);
  }

  function initHome() {
    const params = new URLSearchParams(location.search);
    const legacy = { '#vips': 'vips', '#extras': 'extras', '#mansoes': 'mansoes', '#carros': 'carros' };
    let cat = params.get('cat') || legacy[location.hash] || 'all';
    if (cat !== 'all' && !C.find(c => c.id === cat)) cat = 'all';
    state.q = params.get('q') || '';
    $$('[data-search] input').forEach(i => i.value = state.q);
    const jump = params.get('cat') || params.get('q') || legacy[location.hash];
    state.cat = cat;
    $$('#catnav .chip').forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
    renderShop();
    if (jump) setTimeout(() => $('#loja').scrollIntoView(), 50);

    $('#sortSelect').addEventListener('change', e => { state.sort = e.target.value; renderShop(); });
    document.addEventListener('click', e => {
      const a = e.target.closest('#catnav .chip, [data-cat-link]'); if (!a) return;
      e.preventDefault(); setCat(a.dataset.cat || a.dataset.catLink, true);
    });
    $$('[data-search] input').forEach(i => i.addEventListener('input', e => {
      state.q = e.target.value;
      $$('[data-search] input').forEach(o => { if (o !== e.target) o.value = state.q; });
      renderShop();
    }));

    const f = byId('mansao-premium');
    const hf = $('#heroFeature');
    if (hf && f) hf.innerHTML = `
      <span class="hf-label">Destaque</span>
      <div class="hf-img" data-quick="${f.id}" role="button" tabindex="0" aria-label="Ver ${esc(f.name)}"><img src="${f.img}" alt="${esc(f.name)}"></div>
      <div class="hf-body"><div><h3>${f.name}</h3><small>${f.short}</small></div><span class="price" style="font-size:28px"><span class="cur">R$</span>${f.price}</span></div>
      <button class="btn btn-gold btn-block" data-buy="${f.id}" style="margin-top:10px">${ICON.cart} Comprar agora</button>`;
  }

  /* ---------- Página de produto ---------- */
  function initProduct() {
    const p = byId(document.body.dataset.product);
    if (!p) return;
    document.title = `${p.name} • Eclipse Valley Loja Oficial`;
    const md = $('meta[name="description"]'); if (md) md.content = `${p.name} por R$ ${p.price} no PIX. ${p.desc}`;
    $$('#catnav .chip').forEach(c => c.classList.toggle('active', c.dataset.cat === p.category));
    const related = P.filter(x => x.category === p.category && x.id !== p.id);
    const more = [...related, ...P.filter(x => x.category !== p.category && x.id !== p.id)].slice(0, 4);
    $('#main').innerHTML = `
      <div class="container">
        <nav class="crumbs" aria-label="Você está em"><a href="index.html">Loja</a> / <a href="index.html?cat=${p.category}#loja">${catOf(p.category).label}</a> / <b>${p.name}</b></nav>
        <div class="pp">
          <div class="pp-media">${imgHTML(p, false)}<span class="badge">${p.badge}</span>${p.tag ? `<span class="tag" style="top:18px;right:18px;bottom:auto">${p.tag}</span>` : ''}</div>
          <div class="pp-info">
            <span class="pcard-cat">${catOf(p.category).label}</span>
            <h1>${p.name}</h1>
            <p class="desc">${p.desc}</p>
            <h6>O que está incluso</h6>
            <ul class="features">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
            <div class="price-box"><div><small>Valor no PIX</small>${priceHTML(p.price)}</div><span class="pix">PIX</span></div>
            <button class="btn btn-gold btn-block" data-buy="${p.id}">${ICON.cart} Comprar agora</button>
            <p class="secure-note">${ICON.shield} Pagamento seguro via PagSeguro</p>
            <div class="pp-perks">
              <div>${ICON.bolt}<b>Entrega</b>Semi-automática</div>
              <div>${ICON.pix}<b>PIX</b>Rápido e seguro</div>
              <div>${ICON.chat}<b>Suporte</b>Pelo Discord</div>
            </div>
          </div>
        </div>
        <section class="related"><h2>Você também pode gostar</h2><div class="grid">${more.map(card).join('')}</div></section>
      </div>`;
  }

  /* ---------- Páginas legais ---------- */
  function initLegal() {
    const here = location.pathname.split('/').pop() || 'index.html';
    $$('.legal-nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === here));
  }

  /* ---------- Eventos globais ---------- */
  document.addEventListener('click', e => {
    const t = e.target;
    const buy = t.closest('[data-buy]'); if (buy) { e.preventDefault(); return openCheckout(buy.dataset.buy); }
    const quick = t.closest('[data-quick]'); if (quick) return openQuick(quick.dataset.quick);
    const conf = t.closest('[data-confirm]'); if (conf) return confirmPurchase(conf.dataset.confirm);
    const edit = t.closest('[data-edit-account]'); if (edit) { closeModal('checkoutModal'); return openAccount(edit.dataset.editAccount); }
    if (t.closest('[data-account]')) return openAccount();
    if (t.closest('[data-cookie-ok]')) return acceptCookies();
    if (t.closest('[data-cookie-settings]')) return $('#cookieBanner').classList.add('show');
    if (t.closest('#toTop')) return window.scrollTo({ top: 0, behavior: 'smooth' });
    if (t.closest('[data-reset]')) { state.q = ''; $$('[data-search] input').forEach(i => i.value = ''); return setCat('all'); }
    if (t.closest('[data-close]') || t.classList.contains('modal')) { const m = t.closest('.modal'); if (m) closeModal(m.id); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') $$('.modal.open').forEach(m => closeModal(m.id));
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-quick]')) { e.preventDefault(); openQuick(e.target.dataset.quick); }
  });
  document.addEventListener('submit', e => {
    if (e.target.id === 'accountForm') return saveAccount(e);
    if (e.target.matches('[data-search]')) {
      e.preventDefault();
      if (isHome) $('#loja').scrollIntoView({ behavior: 'smooth' });
      else location.href = 'index.html?q=' + encodeURIComponent($('input', e.target).value) + '#loja';
    }
  });
  window.addEventListener('scroll', () => { const b = $('#toTop'); if (b) b.classList.toggle('show', scrollY > 800); }, { passive: true });

  renderChrome();
  updateAccountLabel();
  initCookies();
  if (PAGE === 'home') initHome();
  else if (PAGE === 'product') initProduct();
  else if (PAGE === 'legal') initLegal();

  window.openLoginModal = () => openAccount();
})();
