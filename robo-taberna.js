/* Chat de reservas da Taberna Lusitana.
   No site: <script src="robo-taberna.js" data-url="ENDEREÇO DO APP DA WEB" defer></script>
   A chave da Claude NÃO fica aqui: fica guardada na planilha do Google. */
(function () {
  if (window.__tlRobo) return; window.__tlRobo = true;
  var eu = document.currentScript;
  var URL_APP = (eu && eu.getAttribute('data-url')) || window.TL_ROBO_URL || '';
  var TESTE = !!(window.google && google.script && google.script.run);
  var WA = '5541998163838';
  var SAUDA = 'Oii, que bom te ver por aqui! 😊 Aqui é da Taberna Lusitana, casa portuguesa de família em Curitiba 🍷\n\nComo posso te ajudar?';
  var DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  var CHAVE = 'tl-robo-v1';

  var css = '' +
    '.tl-fab{display:inline-flex;align-items:center;gap:8px;position:fixed;right:20px;bottom:20px;z-index:2147483000;border:0;border-radius:999px;background:#B25538;color:#fff;font:600 15px/1 Montserrat,"Segoe UI",Arial,sans-serif;padding:0 22px;min-height:52px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.25)}' +
    '.tl-fab svg{width:22px;height:22px;flex:none}' +
    '@media(max-width:700px){.tl-fab{right:14px;bottom:14px;width:56px;height:56px;min-height:0;padding:0;justify-content:center;border-radius:50%}.tl-fab-txt{display:none}.tl-fab svg{width:26px;height:26px}}' +
    '.tl-chat{--tl-bg:#F7F2EA;--tl-paper:#FFFDF9;--tl-ink:#2b2927;--tl-muted:#6e655c;--tl-line:#e4d8c4;position:fixed;right:20px;bottom:20px;z-index:2147483001;width:min(400px,calc(100vw - 24px));height:min(640px,calc(100dvh - 40px));background:var(--tl-paper);color:var(--tl-ink);border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.35);display:none;flex-direction:column;overflow:hidden;border:1px solid var(--tl-line);font:15px/1.45 Montserrat,"Segoe UI",Arial,sans-serif;text-align:left}' +
    '@media(prefers-color-scheme:dark){.tl-chat{--tl-bg:#1f1d1b;--tl-paper:#282523;--tl-ink:#F2EADC;--tl-muted:#c2b49c;--tl-line:#3d3833}}' +
    '.tl-chat *{box-sizing:border-box}.tl-chat.on{display:flex}' +
    '@media(max-width:520px){.tl-chat{right:0;bottom:0;width:100vw;height:100dvh;border-radius:0}}' +
    '.tl-chat header{background:#2b2927;color:#F2EADC;padding:12px 14px;display:flex;align-items:center;gap:12px}' +
    '.tl-av{width:40px;height:40px;border-radius:50%;background:#B25538;display:grid;place-items:center;font:700 20px Georgia,serif;color:#fff;flex:none}' +
    '.tl-chat header b{display:block;font-size:15px;white-space:nowrap}.tl-chat header span{font-size:13px;color:#D4BD94}' +
    '.tl-chat header button{background:none;border:0;color:#F2EADC;cursor:pointer;font-family:inherit}' +
    '.tl-nova{margin-left:auto;white-space:nowrap;flex:none;height:36px;font-size:13px;border:1px solid #D4BD94!important;border-radius:999px;padding:0 12px}' +
    '.tl-x{font-size:26px;width:44px;height:44px;line-height:1}' +
    '.tl-msgs{flex:1;overflow-y:auto;padding:16px 12px;display:flex;flex-direction:column;gap:6px;background:var(--tl-bg)}' +
    '.tl-b{max-width:85%;padding:9px 13px;border-radius:14px;white-space:pre-wrap;overflow-wrap:anywhere}' +
    '.tl-b.bot{background:var(--tl-paper);border:1px solid var(--tl-line);align-self:flex-start;border-bottom-left-radius:4px}' +
    '.tl-b.eu{background:#B25538;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}' +
    '.tl-b a{color:inherit}.tl-b.sys{align-self:center;background:transparent;color:var(--tl-muted);font-size:13px;text-align:center}' +
    '.tl-dots span{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:var(--tl-muted);animation:tld 1s infinite}' +
    '.tl-dots span:nth-child(2){animation-delay:.15s}.tl-dots span:nth-child(3){animation-delay:.3s}' +
    '@keyframes tld{0%,80%,100%{opacity:.3}40%{opacity:1}}@media(prefers-reduced-motion:reduce){.tl-dots span{animation:none}}' +
    '.tl-chips{display:flex;gap:6px;flex-wrap:wrap;padding:8px 12px 0;background:var(--tl-bg)}' +
    '.tl-chips button{border:1px solid #B25538;background:var(--tl-paper);color:#B25538;border-radius:999px;padding:6px 12px;font-family:inherit;font-size:14px;cursor:pointer;min-height:36px}' +
    '.tl-send{display:flex;gap:8px;padding:10px 12px;border-top:1px solid var(--tl-line);background:var(--tl-paper);margin:0}' +
    '.tl-send textarea{flex:1;resize:none;border:1px solid var(--tl-line);border-radius:12px;padding:10px 12px;font-family:inherit;font-size:16px;background:var(--tl-bg);color:var(--tl-ink);height:46px}' +
    '.tl-send button{width:46px;height:46px;border-radius:50%;border:0;background:#B25538;color:#fff;font-size:20px;cursor:pointer;flex:none}' +
    '.tl-send button:disabled{opacity:.5}' +
    '.tl-wa{display:inline-flex;align-items:center;justify-content:center;align-self:flex-start;min-height:44px;padding:0 18px;border-radius:999px;background:#1f8f4e;color:#fff!important;font-weight:600;text-decoration:none;margin:4px 0}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'tl-fab'; fab.setAttribute('aria-label', 'Reservar mesa · fale com a gente');
  fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg><span class="tl-fab-txt">Reservar mesa · fale com a gente</span>';
  var chat = document.createElement('div');
  chat.className = 'tl-chat'; chat.setAttribute('role', 'dialog'); chat.setAttribute('aria-label', 'Atendimento da Taberna Lusitana');
  chat.innerHTML = '<header><div class="tl-av">T</div><div><b>Taberna Lusitana</b><span>Responde na hora</span></div>' +
    '<button type="button" class="tl-nova">Nova conversa</button><button type="button" class="tl-x" aria-label="Fechar conversa">×</button></header>' +
    '<div class="tl-msgs" aria-live="polite"></div><div class="tl-chips"></div>' +
    '<form class="tl-send"><textarea rows="1" placeholder="Escreva sua mensagem" aria-label="Mensagem"></textarea><button type="submit" aria-label="Enviar">➤</button></form>';
  document.body.appendChild(fab); document.body.appendChild(chat);
  var $ = function (s) { return chat.querySelector(s); };
  var msgsEl = $('.tl-msgs'), txt = $('textarea'), btn = $('.tl-send button'), chipsEl = $('.tl-chips');

  var S = { msgs: [], resId: null, open: false };
  try { var g = JSON.parse(sessionStorage.getItem(CHAVE) || 'null'); if (g && Array.isArray(g.msgs)) S = g; } catch (e) {}
  var guardar = function () { try { sessionStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} };

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var linkify = function (t) { return esc(t).replace(/(https?:\/\/)?tabernalusitana\.com\.br\/cardapio/g, '<a href="https://tabernalusitana.com.br/cardapio" target="_blank" rel="noopener">tabernalusitana.com.br/cardapio</a>').replace(/\(?41\)?\s?9?9816-?3838/g, '<a href="https://wa.me/' + WA + '" target="_blank" rel="noopener">$&</a>'); };
  var partes = function (t) { return t.replace(/\*\*/g, '').split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean); };
  function balao(t, cls) { var b = document.createElement('div'); b.className = 'tl-b ' + cls; b.innerHTML = linkify(t); msgsEl.appendChild(b); msgsEl.scrollTop = msgsEl.scrollHeight; return b; }
  function botaoWa(url, rotulo) { var a = document.createElement('a'); a.className = 'tl-wa'; a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = rotulo || 'Enviar reserva pro WhatsApp da Taberna'; msgsEl.appendChild(a); msgsEl.scrollTop = msgsEl.scrollHeight; }
  // Se o robô cita o WhatsApp da casa, mostra também um botão que abre a conversa direto
  function botaoDe(m) { if (m.wa) botaoWa(m.wa); else if (/99816-?3838/.test(m.content || '')) botaoWa('https://wa.me/' + WA, 'Chamar no WhatsApp'); }
  function chips() {
    var op = S.msgs.length ? [] : ['Quero reservar uma mesa', 'Qual o horário?', 'Tem opção vegetariana?', 'O que é a cataplana?'];
    chipsEl.innerHTML = op.map(function (o) { return '<button type="button">' + esc(o) + '</button>'; }).join('');
  }
  function desenhar() {
    msgsEl.textContent = '';
    partes(SAUDA).forEach(function (p) { balao(p, 'bot'); });
    S.msgs.forEach(function (m) { if (m.role === 'user') balao(m.content, 'eu'); else { partes(m.content).forEach(function (p) { balao(p, 'bot'); }); botaoDe(m); } });
    chips();
  }
  function semana(iso) { var a = iso.split('-').map(Number); return new Date(Date.UTC(a[0], a[1] - 1, a[2])).getUTCDay(); }
  function textoCasa(r) {
    var dia = DIAS[semana(r.data)], dm = r.data.split('-');
    var sem = /^(nenhuma|n[ãa]o\b|sem restri)/i.test(r.restricoes || '');
    return 'Olá! Fiz uma reserva pelo site da Taberna 😊\n📅 ' + dia[0].toUpperCase() + dia.slice(1) + ', ' + dm[2] + '/' + dm[1] + ', às ' + r.horario +
      '\n👥 ' + r.pessoas + ' pessoa' + (r.pessoas == 1 ? '' : 's') + ', em nome de ' + r.nome + '\n📱 ' + r.whatsapp +
      (r.restricoes && !sem ? '\n⚠️ Restrições: ' + r.restricoes : '') + (r.ocasiao ? '\n🎉 ' + r.ocasiao : '') +
      (r.observacoes ? '\n📝 ' + r.observacoes : '') + (r.status === 'sinal' ? '\n💳 Vou mandar o comprovante do sinal' : '') + '\nCódigo: ' + r.codigo;
  }

  function pedir(corpo) {
    if (TESTE) return new Promise(function (ok, falha) { google.script.run.withSuccessHandler(ok).withFailureHandler(falha).conversar(corpo); });
    if (!URL_APP) return Promise.reject(new Error('sem endereço'));
    return fetch(URL_APP, { method: 'POST', body: JSON.stringify(corpo) }).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); });
  }

  var ocupado = false;
  function enviar(t) {
    t = (t || '').trim(); if (!t || ocupado) return;
    ocupado = true; btn.disabled = true; txt.value = '';
    S.msgs.push({ role: 'user', content: t }); balao(t, 'eu'); chipsEl.textContent = ''; guardar();
    var dots = balao('', 'bot tl-dots'); dots.innerHTML = '<span></span><span></span><span></span>';
    var hist = S.msgs.map(function (m) { return { role: m.role, content: m.content }; });
    pedir({ msgs: hist, resId: S.resId }).then(function (r) {
      if (!r || r.erro) throw r || {};
      dots.remove();
      if (r.resId) S.resId = r.resId;
      var m = { role: 'assistant', content: r.texto };
      if (r.reserva) m.wa = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(textoCasa(r.reserva));
      S.msgs.push(m); guardar();
      var ps = partes(r.texto), k = 0;
      (function prox() { if (k < ps.length) { balao(ps[k++], 'bot'); setTimeout(prox, 350); } else botaoDe(m); })();
    }).catch(function (e) {
      dots.remove(); S.msgs.pop(); guardar();
      var c = e && e.erro;
      balao(c === 'limite' || c === 'ocupado' ? 'Muita gente falando agora 😅 Tenta de novo em um minutinho? Ou chama a gente no WhatsApp (41) 99816-3838.'
        : c === 'sem_chave' || c === 'sem_credito' ? 'O atendimento pelo chat está pausado agora. Para reservar, chama a gente no WhatsApp (41) 99816-3838 😊'
        : 'Opa, deu um probleminha aqui. Pode mandar de novo? Se continuar, chama no WhatsApp (41) 99816-3838.', 'sys');
      txt.value = t;
    }).then(function () { ocupado = false; btn.disabled = false; });
  }

  function abrir(v) { S.open = v; chat.classList.toggle('on', v); fab.style.display = v ? 'none' : ''; guardar(); if (v) { msgsEl.scrollTop = msgsEl.scrollHeight; txt.focus(); } }
  fab.addEventListener('click', function () { abrir(true); });
  $('.tl-x').addEventListener('click', function () { abrir(false); });
  $('.tl-nova').addEventListener('click', function () { if (ocupado) return; S.msgs = []; S.resId = null; guardar(); desenhar(); txt.focus(); });
  chipsEl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) enviar(b.textContent); });
  $('form').addEventListener('submit', function (e) { e.preventDefault(); enviar(txt.value); });
  txt.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); enviar(txt.value); } });
  // Qualquer botão do site com data-abrir-chat abre a conversa
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-abrir-chat]'); if (a) { e.preventDefault(); abrir(true); } });
  window.abrirChatTaberna = function () { abrir(true); };

  desenhar(); if (S.open || TESTE) abrir(true);
})();
