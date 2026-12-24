'use strict';

/**
 * Shapes model wrapper (Desert Ant Labs, runs in-browser via WASM).
 * Falls back to a labelled geometric fit if the model is unavailable or
 * returns null — the app always says which path produced a shape.
 */

let recognizer = null;
let loadPromise = null;

export function modelState() {
  if (recognizer) return 'ready';
  if (loadPromise) return 'loading';
  return 'error';
}

export async function loadShapes(onProgress) {
  if (recognizer) return recognizer;
  if (!loadPromise) {
    loadPromise = (async () => {
      const { Shapes } = await import('@desert-ant-labs/shapes');
      recognizer = await Shapes.load({
        onProgress: (fraction) => onProgress && onProgress(fraction),
      });
      return recognizer;
    })().catch((error) => {
      loadPromise = null;
      throw error;
    });
  }
  return loadPromise;
}

function boundsOf(points) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of points) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
  }
  return { minX, minY, maxX, maxY, w: maxX - minX, h: maxY - minY, cx: (minX + maxX) / 2, cy: (minY + maxY) / 2 };
}

/** Deterministic fallback fit, used only when the model cannot answer. */
export function fitGeometry(points) {
  const b = boundsOf(points);
  const start = points[0];
  const end = points[points.length - 1];
  const closedDist = Math.hypot(start.x - end.x, start.y - end.y);
  const diag = Math.hypot(b.w, b.h) || 1;
  const isClosed = closedDist < diag * 0.28;
  const relPoints = points.map((p) => ({ x: p.x - b.cx, y: p.y - b.cy }));
  if (!isClosed && (b.w > b.h * 2.2 || b.h > b.w * 2.2)) {
    return { kind: 'line', x: b.cx, y: b.cy, w: Math.max(b.w, b.h), h: 12, angle: Math.atan2(b.h, b.w), relPoints, engine: 'fit-fallback' };
  }
  if (isClosed) {
    const aspect = b.w / Math.max(1, b.h);
    const kind = aspect > 0.65 && aspect < 1.55 ? 'ellipse' : 'rectangle';
    return { kind, x: b.cx, y: b.cy, w: Math.max(20, b.w), h: Math.max(20, b.h), angle: 0, relPoints, engine: 'fit-fallback' };
  }
  return { kind: 'line', x: b.cx, y: b.cy, w: Math.max(b.w, b.h), h: 12, angle: Math.atan2(end.y - start.y, end.x - start.x), relPoints, engine: 'fit-fallback' };
}

export function geometryFromShape(shape, points) {
  const base = boundsOf(shape.outline && shape.outline.length ? shape.outline : points);
  const rel = (pts) => pts.map((p) => ({ x: p.x - base.cx, y: p.y - base.cy }));
  switch (shape.kind) {
    case 'ellipse':
      return {
        kind: 'ellipse',
        x: shape.center.x, y: shape.center.y,
        w: shape.semiMajor * 2, h: shape.semiMinor * 2,
        angle: shape.rotation || 0,
        relPoints: rel(shape.outline || points),
        engine: 'shapes',
      };
    case 'rectangle': {
      const xs = shape.corners.map((c) => c.x);
      const ys = shape.corners.map((c) => c.y);
      return {
        kind: 'rectangle',
        x: base.cx, y: base.cy,
        w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys),
        angle: 0, relPoints: rel(shape.corners), engine: 'shapes',
      };
    }
    case 'line':
    case 'curve':
    case 'arrow': {
      const from = shape.from;
      const to = shape.to;
      return {
        kind: 'line',
        x: (from.x + to.x) / 2, y: (from.y + to.y) / 2,
        w: Math.hypot(to.x - from.x, to.y - from.y), h: 12,
        angle: Math.atan2(to.y - from.y, to.x - from.x),
        relPoints: rel(shape.outline || points), engine: 'shapes', arrow: shape.kind === 'arrow',
      };
    }
    case 'scribble':
      return { kind: 'scribble', hull: shape.hull, engine: 'shapes' };
    case 'triangle':
    case 'diamond':
    case 'pentagon':
    case 'hexagon':
    case 'star':
    case 'heart':
    case 'cloud':
      return {
        kind: shape.kind, x: base.cx, y: base.cy,
        w: Math.max(20, base.w), h: Math.max(20, base.h),
        angle: 0, relPoints: rel(shape.vertices || shape.outline || points), engine: 'shapes',
      };
    default:
      return { ...fitGeometry(points), relPoints: rel(points) };
  }
}

/**
 * Recognise one finished drawing (one or more strokes).
 * Returns { geometry|null, scribbleHull|null, ms, engine }.
 */
export async function recognizeStrokes(strokes) {
  const points = strokes.flatMap((s) => s.points);
  const started = performance.now();
  if (recognizer && points.length >= 2) {
    try {
      const input = strokes.length === 1 ? strokes[0].points : strokes.map((s) => ({ points: s.points }));
      const shape = await recognizer.recognize(input, { rotation: 'snapped' });
      const ms = performance.now() - started;
      if (shape) {
        const geometry = geometryFromShape(shape, points);
        if (geometry.kind === 'scribble') return { geometry: null, scribbleHull: geometry.hull, ms, engine: 'shapes' };
        return { geometry, scribbleHull: null, ms, engine: 'shapes' };
      }
    } catch (error) {
      console.warn('Shapes recognition failed, using fit fallback', error);
    }
  }
  const ms = performance.now() - started;
  return { geometry: fitGeometry(points), scribbleHull: null, ms, engine: 'fit-fallback' };
}
