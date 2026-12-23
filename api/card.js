// The picture shown when someone shares the link. It is drawn with the game's own code, so it always matches the game.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const W = 1200, H = 630;
const PLACE = `
size();
const c = cx, stage = (who, x, y, s) => { Object.assign(look, PEOPLE[who].set, { who }); S.me.yay = .35; S.mode = 'point'; put2(() => drawMe(), x, y, s); };
const put2 = (fn, x, y, s) => { const p = P(0, 0, PZ); c.save(); c.translate(x, y); c.scale(s / p[2], s / p[2]); c.translate(-p[0], -p[1]); fn(); c.restore(); };
c.drawImage(bg, 0, 0, W, H); stadium(); net();
S.t = .3; S.lv = 2; S.op.x = 0; S.op.side = -1; drawOp([650, 690, 290]);
S.me.side = 1; stage(1, 930, 905, 325);
c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
const words = (t, x, y, px, col) => { c.font = px + 'px Shrikhand'; c.lineWidth = px * .2; c.strokeStyle = '#17323a'; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y); };
words('Desert', 44, 400, 128, '#fff4dc'); words('liveball', 44, 512, 128, '#e3f23c'); words('How long can you hold the court?', 48, 584, 34, '#fff4dc');
`;
let png;
async function draw() {
  const { createCanvas, GlobalFonts } = await import('@napi-rs/canvas'), root = process.cwd(); // vercel.json packs the files read here
  const src = ['rules', 'court', 'players', 'people', 'stadium'].map(f => readFileSync(join(root, f + '.js'), 'utf8')).join('\n');
  GlobalFonts.registerFromPath(join(root, 'node_modules/@fontsource/shrikhand/files/shrikhand-latin-400-normal.woff'), 'Shrikhand');
  const main = createCanvas(W, H), blank = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? [][Symbol.iterator] : k === 'getBoundingClientRect' ? () => ({ top: 0 }) : blank, set: () => true, apply: () => blank });
  const document = { getElementById: id => id === 'c' ? main : blank, createElement: () => createCanvas(300, 150), head: blank };
  new Function('document', 'matchMedia', 'localStorage', 'innerWidth', 'innerHeight', 'devicePixelRatio', 'window', src + PLACE)(document, () => ({ matches: true }), { getItem: () => null, setItem() {} }, W, H, 1, {});
  return main.toBuffer('image/png');
}
export default async function handler(req, res) {
  try { png ||= await draw(); res.setHeader('Content-Type', 'image/png'); res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=31536000'); return res.status(200).send(png); }
  catch (e) { console.error(e); return res.status(500).send('unavailable'); }
}
