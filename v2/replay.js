/* Replays recorded answers of the local Planriva server so the review UI runs as a static page. */
(() => {
  const BASE = new URL('rec/', document.currentScript.src);
  const ADV = new Set(['/api/models', '/api/review/reply', '/api/review/table/confirm', '/api/review/table/apply',
    '/api/review/external-bcf', '/api/profile', '/api/requirements/document', '/api/requirements/status', '/api/requirements/drafts']);
  const realFetch = window.fetch.bind(window);
  const applyOf = b => { try { return !!JSON.parse(b || '{}').apply; } catch { return false; } };
  const field = (b, k) => { try { return JSON.parse(b || '{}')[k] || ''; } catch { return ''; } };
  const keyOf = (m, p, q, b) => m + ' ' + p + '?' + q + (p === '/api/review/fix' ? '#' + (applyOf(b) ? 1 : 0)
    : p === '/api/review/package' ? '#' + (field(b, 'language') || 'en') : p === '/api/review/bcf' ? '#' + (field(b, 'version') || '2.1') : '');
  let E = [], sets = [], cursor = 0, used = {}, asked = false;
  const ready = realFetch(new URL('index.json', BASE)).then(r => r.json()).then(lists => {
    // Two recordings of the same steps: without project rules, and with them saved first.
    sets = lists.map(list => list.map((e, i) => {
      const k = keyOf(e.m, e.p, e.q, e.b);
      return { ...e, i, k, adv: e.m === 'POST' && (ADV.has(e.p) || (e.p === '/api/review/fix' && applyOf(e.b))) };
    }));
    E = sets[0];
  });
  const nextAdv = c => { for (let i = c; i < E.length; i++) if (E[i].adv) return i; return E.length; };

  async function answer(url, opts = {}) {
    await ready;
    const m = (opts.method || 'GET').toUpperCase(), p = url.pathname.slice(url.pathname.indexOf('/api/'));
    // A BCF from another tool holds no answer to an approval page.
    if (p === '/api/review/reply' && /\.bcf(zip)?$/i.test((opts.body && opts.body.name) || ''))
      return new Response('{"error":"No answers in this file"}', { status: 400, headers: { 'Content-Type': 'application/json' } });
    if (p === '/api/review/proposal') asked = true;
    if (p === '/api/review/reply') asked = false;
    const k = keyOf(m, p, url.search.slice(1), typeof opts.body === 'string' ? opts.body : '');
    if (m === 'POST' && p === '/api/profile' && E !== sets[1]) {
      // Move to the same place in the recording that has the rules.
      const steps = E.slice(0, cursor).filter(e => e.adv), want = steps.length + 1;
      E = sets[1]; cursor = 0; used = {};
      for (let n = 0; cursor < E.length && n < want; cursor++) if (E[cursor].adv) n++;
      const saved = E.find(e => e.k === k);
      return reply(saved);
    }
    const starts = E.filter(e => e.p === '/api/models').map(e => e.i), from = [...starts].reverse().find(i => i < cursor) ?? 0,
      to = starts.find(i => i >= cursor && i > from) ?? E.length;
    // A change belongs to the model that is open; questions may be answered from anywhere.
    const free = m === 'GET' || p === '/api/models' || p === '/api/review/decision' || p === '/api/profile';
    const same = E.filter(e => e.k === k && (free || (e.i >= from && e.i < to)));
    let hit = null;
    if (same.length && same[0].adv) {
      hit = same.find(e => e.i >= cursor);
      if (hit) { cursor = hit.i + 1; used = {}; } else hit = same[same.length - 1];
    } else if (same.length) {
      const end = nextAdv(cursor), win = same.filter(e => e.i >= cursor && e.i < end);
      if (win.length) { const n = used[k] || 0; hit = win[Math.min(n, win.length - 1)]; used[k] = n + 1; }
      else { const before = same.filter(e => e.i < cursor); hit = before.length ? before[before.length - 1] : same[0]; }
    }
    if (!hit) return new Response(JSON.stringify({ error: 'This step is shown with the other model of the walkthrough.' }),
      { status: 404, headers: { 'Content-Type': 'application/json' } });
    return reply(hit);
  }

  async function reply(hit) {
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
  // "Add a file from the team" takes whichever file the walkthrough expects next.
  const second = () => E.slice(0, cursor).filter(e => e.p === '/api/models').length > 1;
  const teamFile = () => asked ? FILES.replyFile[0] : second() ? FILES.extFile[0] : FILES.tableFile[0];
  const taken = {}, click = HTMLInputElement.prototype.click;
  HTMLInputElement.prototype.click = function () {
    const list = this.type === 'file' && (this.id === 'anyFile' ? [teamFile()] : FILES[this.id]);
    if (!list) return click.call(this);
    const n = taken[this.id] || 0;
    taken[this.id] = n + 1;
    const dt = new DataTransfer();
    dt.items.add(new File([new Uint8Array([10])], list[Math.min(n, list.length - 1)]));
    this.files = dt.files;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  };
})();
