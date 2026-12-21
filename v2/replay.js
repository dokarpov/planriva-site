/* Replays recorded answers of the local Planriva server so the review UI runs as a static page. */
(() => {
  const BASE = new URL('rec/', document.currentScript.src);
  const ADV = new Set(['/api/models', '/api/review/reply', '/api/review/table/confirm', '/api/review/table/apply',
    '/api/review/external-bcf', '/api/requirements/document', '/api/requirements/status', '/api/requirements/drafts']);
  const realFetch = window.fetch.bind(window);
  const applyOf = b => { try { return !!JSON.parse(b || '{}').apply; } catch { return false; } };
  const keyOf = (m, p, q, b) => m + ' ' + p + '?' + q + (p === '/api/review/fix' ? '#' + (applyOf(b) ? 1 : 0) : '');
  let E = [], cursor = 0, used = {};
  const ready = realFetch(new URL('index.json', BASE)).then(r => r.json()).then(list => {
    E = list.map((e, i) => {
      const k = keyOf(e.m, e.p, e.q, e.b);
      return { ...e, i, k, adv: e.m === 'POST' && (ADV.has(e.p) || (e.p === '/api/review/fix' && applyOf(e.b))) };
    });
  });
  const nextAdv = c => { for (let i = c; i < E.length; i++) if (E[i].adv) return i; return E.length; };

  async function answer(url, opts = {}) {
    await ready;
    const m = (opts.method || 'GET').toUpperCase(), p = url.pathname.slice(url.pathname.indexOf('/api/'));
    const k = keyOf(m, p, url.search.slice(1), typeof opts.body === 'string' ? opts.body : '');
    const same = E.filter(e => e.k === k);
    let hit = null;
    if (same.length && same[0].adv) {
      hit = same.find(e => e.i >= cursor);
      if (hit) { cursor = hit.i + 1; used = {}; } else hit = same[same.length - 1];
    } else if (same.length) {
      const end = nextAdv(cursor), win = same.filter(e => e.i >= cursor && e.i < end);
      if (win.length) { const n = used[k] || 0; hit = win[Math.min(n, win.length - 1)]; used[k] = n + 1; }
      else { const before = same.filter(e => e.i < cursor); hit = before.length ? before[before.length - 1] : same[0]; }
    }
    if (!hit) return new Response(JSON.stringify({ error: 'This step is not part of the walkthrough.' }),
      { status: 404, headers: { 'Content-Type': 'application/json' } });
    const body = await (await realFetch(new URL(hit.f, BASE))).arrayBuffer();
    const headers = { 'Content-Type': hit.ct };
    if (hit.cd) headers['Content-Disposition'] = hit.cd;
    return new Response(body, { status: hit.s, headers });
  }

  window.fetch = (input, opts) => {
    const url = new URL(typeof input === 'string' ? input : input.url, location.href);
    if (url.origin === location.origin && url.pathname === '/health')
      return Promise.resolve(new Response('{"ok":true,"modelLoaded":false}', { headers: { 'Content-Type': 'application/json' } }));
    if (url.origin === location.origin && url.pathname.includes('/api/')) return answer(url, opts);
    return realFetch(input, opts);
  };

  // File pickers take the files of the walkthrough, in order.
  const FILES = { file: ['d1-klassiqua-office.ifc', 'd2-klassiqua-office.ifc'], replyFile: ['approval-stair-walls-reply.json'],
    tableFile: ['values-fire-doors-filled.xlsx'], reqFile: ['requisitos-ejemplo.txt'], extFile: ['coordination-demo.bcf'] };
  const taken = {}, click = HTMLInputElement.prototype.click;
  HTMLInputElement.prototype.click = function () {
    const list = this.type === 'file' && FILES[this.id];
    if (!list) return click.call(this);
    const n = taken[this.id] || 0;
    taken[this.id] = n + 1;
    const dt = new DataTransfer();
    dt.items.add(new File([new Uint8Array([10])], list[Math.min(n, list.length - 1)]));
    this.files = dt.files;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  };
})();
