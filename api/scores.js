import { list, put, del } from '@vercel/blob';
import { createHash } from 'node:crypto';

// Each player has one entry. Its file name holds the score, so a listing comes back best first.
// s/<999-reign>-<9999-rally>-<name>-<player>-<look>-<h>.txt (older entries have no look; h means the reign used a second serve, no h means a Perfect run)
const PRE = 's/', KEEP = 200;
// One person on two devices: second device -> first. They share one entry, with the best of both.
const SAME = { eb1149a546f7e6b5: '9e38e72096f6afd1' };
const read = b => { const m = /^s\/(\d{3})-(\d{4})-([A-Za-z0-9_]{1,12})-([0-9a-f]{16})(?:-([0-9a-z]{10,60}))?(-h)?\.txt$/.exec(b.pathname); return m && { urls: [b.url], held: 999 - m[1], rally: 9999 - m[2], name: m[3].replace(/_/g, ' '), who: SAME[m[4]] || m[4], look: m[5] || '', helped: !!m[6] }; };
const order = (a, b) => b.held - a.held || b.rally - a.rally;
const fold = rows => { const by = new Map(); for (const r of rows.sort(order)) { const o = by.get(r.who); if (o) { if (o.held === r.held) o.helped = o.helped && r.helped; o.rally = Math.max(o.rally, r.rally); o.look = o.look || r.look; o.urls.push(...r.urls); } else by.set(r.who, r); } return [...by.values()].sort(order); };
const all = async () => fold((await list({ prefix: PRE, limit: 1000 })).blobs.map(read).filter(Boolean));
const hidden = () => (process.env.HIDE_NAMES || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
const board = (rows, who) => { const h = hidden(), ok = rows.filter(r => !h.includes(r.name.toLowerCase())), i = ok.findIndex(r => r.who === who); return { top: ok.slice(0, 10).map(({ name, held, rally, look, helped, who: w }) => ({ name, held, rally, look, perfect: !helped, me: w === who })), place: i < 0 ? null : i + 1, players: ok.length }; };

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') { res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=300'); return res.status(200).json(board(await all())); }
    if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
    res.setHeader('Cache-Control', 'no-store');
    const { name, held, rally, player, look, helped } = req.body || {};
    const n = String(name || '').normalize('NFD').replace(/[^A-Za-z0-9 ]/g, '').trim().replace(/\s+/g, ' ').slice(0, 12).trim();
    if (!n || !Number.isInteger(held) || held < 1 || held > 300 || !Number.isInteger(rally) || rally < 0 || rally > 5000 || !/^[0-9a-f-]{20,40}$/.test(player || '')) return res.status(400).json({ error: 'score' });
    const id = createHash('sha256').update(player).digest('hex').slice(0, 16), who = SAME[id] || id;
    let rows = await all();
    const old = rows.find(r => r.who === who), h = Math.max(held, old ? old.held : 0), y = Math.max(rally, old ? old.rally : 0), l = /^[0-9a-z]{10,60}$/.test(look || '') ? look : old ? old.look : '';
    // The mark belongs to the longest reign. Matching it without help makes it Perfect. Older pages do not say, so nothing changes for them.
    const u = !old || held > old.held ? helped === true : held === old.held && helped === false ? false : old.helped;
    if (!old || old.urls.length > 1 || h !== old.held || y !== old.rally || n !== old.name || l !== old.look || u !== old.helped) {
      const path = `${PRE}${String(999 - h).padStart(3, '0')}-${String(9999 - y).padStart(4, '0')}-${n.replace(/ /g, '_')}-${who}${l && '-' + l}${u ? '-h' : ''}.txt`;
      const b = await put(path, '1', { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'text/plain' });
      rows = rows.filter(r => r.who !== who).concat({ urls: [b.url], held: h, rally: y, name: n, who, look: l, helped: u }).sort(order);
      const drop = (old ? old.urls : []).filter(u => u !== b.url).concat(rows.splice(KEEP).flatMap(r => r.urls));
      if (drop.length) await del(drop);
    }
    return res.status(200).json(board(rows, who));
  } catch (e) { console.error(e); return res.status(503).json({ error: 'unavailable' }); }
}
