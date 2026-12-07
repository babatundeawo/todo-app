(function () {
  'use strict';
  var KEY = 'doable-tasks', C = 113.1;
  var $ = function (s) { return document.querySelector(s); };
  var list = $('#list'), form = $('#add-form'), input = $('#new-task'), errEl = $('#form-error');
  var tasks = [], filter = 'all', deferredInstall = null;

  function load() {
    try { var d = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(d)) tasks = d.filter(function (t) { return t && typeof t.text === 'string'; }); } catch (e) { tasks = []; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch (e) { toast('Could not save. Is storage full or blocked?'); }
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  function icon(kind) {
    var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', kind === 'tick' ? 'M5 12.5l4.5 4.5L19 7' : 'M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3');
    s.appendChild(p); return s;
  }

  function node(t) {
    var li = document.createElement('li'); li.className = 'item' + (t.done ? ' done' : ''); li.dataset.id = t.id;
    var c = document.createElement('button'); c.type = 'button'; c.className = 'check'; c.setAttribute('role', 'checkbox');
    c.setAttribute('aria-checked', String(t.done)); c.setAttribute('aria-label', 'Mark "' + t.text + '" as ' + (t.done ? 'not done' : 'done'));
    var box = document.createElement('span'); box.className = 'box'; box.appendChild(icon('tick')); c.appendChild(box);
    var tx = document.createElement('span'); tx.className = 'text'; tx.textContent = t.text;
    var d = document.createElement('button'); d.type = 'button'; d.className = 'del'; d.setAttribute('aria-label', 'Delete "' + t.text + '"'); d.appendChild(icon('bin'));
    li.append(c, tx, d); return li;
  }

  function render() {
    var shown = tasks.filter(function (t) { return filter === 'all' || (filter === 'done' ? t.done : !t.done); });
    list.replaceChildren.apply(list, shown.map(node));
    var done = tasks.filter(function (t) { return t.done; }).length, total = tasks.length, pct = total ? Math.round(done / total * 100) : 0;
    $('#ring-fill').setAttribute('stroke-dashoffset', String(C * (1 - pct / 100)));
    $('#ring-text').textContent = pct + '%';
    $('#summary').textContent = !total ? 'Nothing yet. Add your first task.' : done === total ? 'All done. Enjoy the quiet.' : (total - done) + ' left to do, ' + done + ' done.';
    $('#clear-done').hidden = !done;
    var empty = !shown.length; $('#empty').hidden = !empty;
    $('#empty-text').textContent = !total ? 'A clear list. A clear mind.' : filter === 'done' ? 'Nothing completed yet.' : 'Nothing left to do here.';
    document.querySelectorAll('.tabs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === filter)); });
  }

  function toast(msg, actionLabel, action, ms) {
    var box = $('#toasts'), t = document.createElement('div'); t.className = 'toast';
    var m = document.createElement('span'); m.textContent = msg; t.appendChild(m);
    var close = function () { t.remove(); };
    if (actionLabel) { var b = document.createElement('button'); b.type = 'button'; b.textContent = actionLabel; b.addEventListener('click', function () { action(); close(); }); t.appendChild(b); }
    box.appendChild(t); if (ms !== 0) setTimeout(close, ms || 5000);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) { errEl.textContent = 'Type a task first.'; errEl.hidden = false; input.focus(); return; }
    errEl.hidden = true;
    tasks.unshift({ id: uid(), text: text, done: false });
    input.value = ''; save(); render(); input.focus(); maybeInstall();
  });

  list.addEventListener('click', function (e) {
    var li = e.target.closest('.item'); if (!li) return;
    var i = tasks.findIndex(function (t) { return t.id === li.dataset.id; }); if (i < 0) return;
    if (e.target.closest('.check')) { tasks[i].done = !tasks[i].done; save(); render(); }
    else if (e.target.closest('.del')) {
      var removed = tasks[i], pos = i;
      li.classList.add('leaving');
      setTimeout(function () {
        tasks = tasks.filter(function (t) { return t.id !== removed.id; }); save(); render();
        toast('Task deleted', 'Undo', function () { tasks.splice(Math.min(pos, tasks.length), 0, removed); save(); render(); });
      }, 220);
    }
  });

  document.querySelector('.tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (b) { filter = b.dataset.filter; render(); }
  });
  $('#clear-done').addEventListener('click', function () {
    var kept = tasks.filter(function (t) { return !t.done; }), gone = tasks.filter(function (t) { return t.done; }), before = tasks.slice();
    tasks = kept; save(); render();
    toast(gone.length + ' completed task' + (gone.length > 1 ? 's' : '') + ' cleared', 'Undo', function () { tasks = before; save(); render(); });
  });

  $('#theme-btn').addEventListener('click', function () {
    var n = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', n);
    try { localStorage.setItem('doable-theme', n); } catch (e) {}
  });

  /* Install */
  function standalone() { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }
  function dismissed() { try { return localStorage.getItem('doable-install-dismissed') === '1'; } catch (e) { return false; } }
  function maybeInstall() {
    if (standalone() || dismissed() || !$('#install').hidden) return;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (deferredInstall) { $('#install').hidden = false; }
    else if (ios) { $('#install-text').textContent = 'To install: tap the Share button in Safari, then "Add to Home Screen".'; $('#install-yes').hidden = true; $('#install').hidden = false; }
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredInstall = e; if (tasks.length) maybeInstall(); });
  window.addEventListener('appinstalled', function () { $('#install').hidden = true; deferredInstall = null; });
  $('#install-yes').addEventListener('click', function () {
    if (!deferredInstall) return; deferredInstall.prompt();
    deferredInstall.userChoice.then(function () { deferredInstall = null; $('#install').hidden = true; });
  });
  $('#install-no').addEventListener('click', function () {
    $('#install').hidden = true; try { localStorage.setItem('doable-install-dismissed', '1'); } catch (e) {}
  });

  /* Offline state */
  window.addEventListener('offline', function () { toast('You are offline. Your tasks still work.'); });
  window.addEventListener('online', function () { toast('Back online.', null, null, 2500); });

  /* Service worker and update flow */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        function offer(w) { toast('A new version is ready.', 'Refresh', function () { w.postMessage('SKIP_WAITING'); }, 0); }
        if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
        reg.addEventListener('updatefound', function () {
          var w = reg.installing; if (!w) return;
          w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); });
        });
      }).catch(function () {});
      var reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () { if (reloaded) return; reloaded = true; location.reload(); });
    });
  }

  load(); render();
  if (/[?&]new=1/.test(location.search)) input.focus();
})();
