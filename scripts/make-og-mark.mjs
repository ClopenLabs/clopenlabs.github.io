/**
 * Draws public/og-mark.png: the clopen mark as a raster logo for the
 * Open Graph cards (CanvasKit has no SVG support, so the mark from
 * Logo.astro is re-drawn here with the same geometry).
 *
 * Generated, not committed. Runs before build.
 */
import CanvasKitInit from 'canvaskit-wasm';
import { writeFile } from 'node:fs/promises';
import { Buffer } from 'node:buffer';

const SIZE = 176; // 2x the 88px the cards render it at
const ACCENT = [0x2f / 255, 0x5d / 255, 0x8a / 255, 1];

const CanvasKit = await CanvasKitInit();
const surface = CanvasKit.MakeSurface(SIZE, SIZE);
if (!surface) throw new Error('make-og-mark: could not create a CanvasKit surface');
const canvas = surface.getCanvas();
canvas.clear(CanvasKit.TRANSPARENT);

const accent = CanvasKit.Color4f(...ACCENT);
const r = SIZE * 0.375; // matches r=12 in a 32-unit viewBox
const cx = SIZE / 2;
const stroke = SIZE * 0.078; // matches stroke-width 2.5
const oval = CanvasKit.LTRBRect(cx - r, cx - r, cx + r, cx + r);

// Tinted interior.
const fill = new CanvasKit.Paint();
fill.setColor(CanvasKit.Color4f(ACCENT[0], ACCENT[1], ACCENT[2], 0.12));
fill.setStyle(CanvasKit.PaintStyle.Fill);
fill.setAntiAlias(true);
canvas.drawCircle(cx, cx, r, fill);

const outline = () => {
  const paint = new CanvasKit.Paint();
  paint.setColor(accent);
  paint.setStyle(CanvasKit.PaintStyle.Stroke);
  paint.setStrokeWidth(stroke);
  paint.setStrokeCap(CanvasKit.StrokeCap.Round);
  paint.setAntiAlias(true);
  return paint;
};

// Closed half: the left semicircle, solid.
const solid = outline();
canvas.drawArc(oval, 90, 180, false, solid);

// Open half: the right semicircle, dashed.
const dashed = outline();
const period = (Math.PI * r) / 5; // five dashes across the semicircle
dashed.setPathEffect(CanvasKit.PathEffect.MakeDash([period * 0.59, period * 0.41], 0));
canvas.drawArc(oval, 270, 180, false, dashed);

surface.flush();
const image = surface.makeImageSnapshot();
const png = image.encodeToBytes(CanvasKit.ImageFormat.PNG, 100);
if (!png) throw new Error('make-og-mark: PNG encoding failed');

await writeFile('./public/og-mark.png', Buffer.from(png));

image.delete();
[fill, solid, dashed].forEach((paint) => paint.delete());
surface.delete();

console.log(`make-og-mark: public/og-mark.png (${SIZE}x${SIZE})`);
