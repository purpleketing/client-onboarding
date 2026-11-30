// Builds contact sheets from qa/shots: node qa/sheet.js <prefix> <cols> <tileWidth>
const path = require('path'); const fs = require('fs');
const sharp = require('D:/agent manager/Purple Hiring/Sales Presentation Guide/Sales Mailing Generator/purple-pitch-light/node_modules/sharp');
const dir = path.join(__dirname, 'shots');
const [prefix, colsArg, twArg, from, to] = process.argv.slice(2);
(async () => {
  let files = fs.readdirSync(dir).filter((f) => f.startsWith(prefix + '-')).sort();
  files = files.slice(Number(from || 0), Number(to || files.length));
  const cols = Number(colsArg || 2); const tw = Number(twArg || 900);
  const meta = await sharp(path.join(dir, files[0])).metadata();
  const th = Math.round((tw * meta.height) / meta.width); const gap = 8;
  const rows = Math.ceil(files.length / cols);
  const tiles = await Promise.all(files.map(async (f, i) => ({ input: await sharp(path.join(dir, f)).resize(tw, th).toBuffer(), left: (i % cols) * (tw + gap), top: Math.floor(i / cols) * (th + gap) })));
  const out = path.join(dir, `_sheet-${prefix}-${from || 0}.png`);
  await sharp({ create: { width: cols * (tw + gap), height: rows * (th + gap), channels: 3, background: '#888888' } }).composite(tiles).png().toFile(out);
  console.log(out);
})();
