import './style.css';
import { Scene } from './scene.js';
import { Physics } from './physics.js';
import { parseCommand } from './parser.js';
import { loadShapes, recognizeStrokes } from './shapes.js';
import { VoiceRecorder, transcribeAudio, fetchVoiceHealth } from './voice.js';

const byId = (id) => document.getElementById(id);
const canvas = byId('board');
const ctx = canvas.getContext('2d');
const stage = canvas.parentElement;
const hint = byId('hint');
const micBtn = byId('micBtn');
const micLabel = byId('micLabel');
const micState = byId('micState');
const chipShapes = byId('chipShapes');
const chipVoz = byId('chipVoz');
const chipCmd = byId('chipCmd');
const objectList = byId('objectList');
const logList = byId('logList');

const scene = new Scene();
const physics = new Physics(scene);
const recorder = new VoiceRecorder();
const PALETTE = ['#f4c85b', '#8ecae6', '#ffb4a2', '#b9f6cb', '#e0aaff', '#ffd166'];

let viewW = 900;
let viewH = 620;
let pendingGeometry = null;
let pendingStrokeGroups = [];
let currentStroke = null;
let drag = null;
let selectedFromCanvas = false;

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * viewW,
    y: ((event.clientY - rect.top) / rect.height) * viewH,
  };
}

function resize() {
  const rect = stage.getBoundingClientRect();
  viewW = Math.max(320, Math.round(rect.width));
  viewH = Math.max(320, Math.round(rect.height));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(viewW * dpr);
  canvas.height = Math.round(viewH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
new ResizeObserver(resize).observe(stage);
resize();

function setChip(el, text, state) {
  el.textContent = text;
  if (state) el.dataset.state = state;
  else delete el.dataset.state;
}

function logEntry(heard, did, opts = {}) {
  const li = document.createElement('li');
  if (!opts.ok) li.className = 'error';
  const heardEl = document.createElement('span');
  heardEl.className = 'heard';
  heardEl.textContent = heard;
  const didEl = document.createElement('span');
  didEl.className = 'did';
  didEl.textContent = did;
  li.append(heardEl, didEl);
  logList.prepend(li);
  while (logList.children.length > 6) logList.lastChild.remove();
}

function refreshObjectList() {
  objectList.textContent = '';
  if (!scene.objects.length) {
    const p = document.createElement('p');
    p.className = 'empty';
    p.textContent = 'Nothing drawn yet.';
    objectList.append(p);
  }
  for (const obj of scene.objects) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'object-chip';
    btn.textContent = `${obj.label} · ${obj.behavior}`;
    btn.setAttribute('aria-pressed', String(scene.selectedId === obj.id));
    btn.addEventListener('click', () => {
      scene.selectedId = obj.id;
      scene.lastCreatedId = obj.id;
      refreshObjectList();
    });
    objectList.append(btn);
  }
  hint.hidden = !(scene.objects.length === 0 && !pendingGeometry);
  if (pendingGeometry) {
    hint.hidden = false;
    hint.textContent = `I see a ${pendingGeometry.kind}. Tap the mic and say what it is — or type a name below.`;
  }
}

function refreshTransport() {
  byId('playBtn').textContent = scene.running ? '⏸ Pause' : '▶ Play';
  byId('playBtn').setAttribute('aria-pressed', String(scene.running));
  const grav = byId('gravityBtn');
  grav.textContent = scene.gravity === 0 ? 'Gravity off' : `Gravity ${scene.gravity === 1 ? 'on' : scene.gravity.toFixed(2)}`;
  grav.setAttribute('aria-pressed', String(scene.gravity > 0));
}

function handleUtterance(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) {
    logEntry('(nothing heard)', 'I did not catch any words. Try again, closer to the mic.', { ok: false });
    return;
  }
  const cmd = parseCommand(trimmed, { hasPending: Boolean(pendingGeometry) });
  const result = scene.applyCommand(cmd, { pendingGeometry });
  if (result.ok && cmd.intent === 'create') pendingGeometry = null;
  if (result.ok) physics.rebuild();
  refreshObjectList();
  refreshTransport();
  const engine = cmd.engine === 'parser-v0' ? 'Parser v0' : cmd.engine;
  logEntry(`“${trimmed}”`, result.message, { ok: result.ok });
  if (cmd.intent === 'unknown') {
    micState.textContent = `${engine}: no command matched. Try “make the ball bounce” or “turn off gravity”.`;
  }
}

// ---------- Templates (scaffolds built through the same scene pipeline) ----------
function templateGeometry(kind, x, y, w, h, color) {
  return { kind, x, y, w, h, angle: 0, color };
}

function applyTemplate(name) {
  const w = viewW;
  const h = viewH;
  scene.snapshot();
  scene.objects = [];
  scene.links = [];
  scene.selectedId = null;
  pendingGeometry = null;
  const colorFor = (i) => PALETTE[i % PALETTE.length];

  if (name === 'solar') {
    scene.createObject(templateGeometry('ellipse', w * 0.32, h * 0.46, 150, 150, '#ffb4a2'), { behavior: 'anchor' }, 'star');
    const planet = scene.createObject(templateGeometry('ellipse', w * 0.62, h * 0.46, 92, 92, colorFor(1)), { behavior: 'anchor' }, 'planet');
    void planet;
    scene.createObject(templateGeometry('ellipse', w * 0.62 + 150, h * 0.3, 36, 36, colorFor(2)), { behavior: 'orbiting', orbitOfRef: 'auto' }, 'moon');
  } else if (name === 'playground') {
    scene.createObject(templateGeometry('rectangle', w * 0.5, h - 46, w * 0.84, 36, '#8ecae6'), { behavior: 'static' }, 'ground');
    scene.createObject(templateGeometry('rectangle', w * 0.3, h * 0.52, 180, 24, '#8ecae6'), { behavior: 'static' }, 'platform');
    scene.createObject(templateGeometry('ellipse', w * 0.52, h * 0.3, 64, 64, colorFor(0)), { behavior: 'bouncy' }, 'ball');
  } else if (name === 'pendulum') {
    const bob = scene.createObject(templateGeometry('ellipse', w * 0.5, h * 0.52, 72, 72, colorFor(3)), {}, 'bob');
    scene.connectObject(bob, null, {});
  }
  physics.rebuild();
  refreshObjectList();
  refreshTransport();
  logEntry(`Template: ${name}`, 'Starter objects are on the board — edit them by voice, tap, or redraw.', { ok: true });
}

// ---------- Rendering ----------
function currentPose(obj) {
  const body = physics.bodyFor(obj.id);
  if (body) return { x: body.position.x, y: body.position.y, angle: body.angle };
  return { x: obj.x, y: obj.y, angle: obj.angle || 0 };
}

function drawObjectShape(obj, pose, opts = {}) {
  ctx.save();
  ctx.translate(pose.x, pose.y);
  ctx.rotate(pose.angle || 0);
  ctx.fillStyle = opts.fill || obj.color || '#f4c85b';
  ctx.strokeStyle = opts.stroke || 'rgba(251,249,243,0.92)';
  ctx.lineWidth = 2.5;
  if (opts.dashed) ctx.setLineDash([8, 6]);
  ctx.beginPath();
  if (obj.kind === 'ellipse') {
    ctx.ellipse(0, 0, obj.w / 2, obj.h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (obj.kind === 'rectangle') {
    const r = 8;
    ctx.roundRect(-obj.w / 2, -obj.h / 2, obj.w, obj.h, r);
    ctx.fill();
    ctx.stroke();
  } else if (obj.kind === 'line') {
    ctx.strokeStyle = opts.stroke || obj.color || '#f4c85b';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-obj.w / 2, 0);
    ctx.lineTo(obj.w / 2, 0);
    ctx.stroke();
    if (obj.arrow) {
      ctx.beginPath();
      ctx.moveTo(obj.w / 2, 0);
      ctx.lineTo(obj.w / 2 - 22, -12);
      ctx.moveTo(obj.w / 2, 0);
      ctx.lineTo(obj.w / 2 - 22, 12);
      ctx.lineWidth = 6;
      ctx.stroke();
    }
  } else if (obj.relPoints && obj.relPoints.length > 2) {
    obj.relPoints.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.ellipse(0, 0, obj.w / 2, obj.h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawLabel(text, x, y) {
  ctx.save();
  ctx.font = '700 14px system-ui, sans-serif';
  const w = ctx.measureText(text).width + 18;
  ctx.fillStyle = 'rgba(16,20,31,0.82)';
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - 13, w, 26, 13);
  ctx.fill();
  ctx.fillStyle = '#fbf9f3';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
  ctx.restore();
}

function render() {
  ctx.fillStyle = '#131926';
  ctx.fillRect(0, 0, viewW, viewH);
  // faint dot grid
  ctx.fillStyle = 'rgba(200,206,222,0.13)';
  for (let x = 24; x < viewW; x += 48) {
    for (let y = 24; y < viewH; y += 48) {
      ctx.beginPath();
      ctx.arc(x, y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // orbit guides
  for (const obj of scene.objects) {
    if (obj.behavior !== 'orbiting' || !obj.orbitOfId) continue;
    const center = scene.byId(obj.orbitOfId);
    if (!center) continue;
    const cp = currentPose(center);
    ctx.save();
    ctx.strokeStyle = 'rgba(244,200,91,0.4)';
    ctx.setLineDash([5, 7]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cp.x, cp.y, obj.orbitRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // links
  for (const link of scene.links) {
    const aObj = scene.byId(link.aId);
    if (!aObj) continue;
    const ap = currentPose(aObj);
    let bx = null;
    let by = null;
    if (link.bId) {
      const bObj = scene.byId(link.bId);
      if (bObj) { const bp = currentPose(bObj); bx = bp.x; by = bp.y; }
    } else if (link.anchor) {
      bx = link.anchor.x; by = link.anchor.y;
      ctx.save();
      ctx.fillStyle = '#f4c85b';
      ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    if (bx !== null) {
      ctx.save();
      ctx.strokeStyle = 'rgba(251,249,243,0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ap.x, ap.y); ctx.lineTo(bx, by); ctx.stroke();
      ctx.restore();
    }
  }

  for (const obj of scene.objects) {
    const pose = currentPose(obj);
    // keep scene coordinates fresh for logic that reads them
    obj.x = pose.x; obj.y = pose.y; obj.angle = pose.angle;
    const selected = scene.selectedId === obj.id;
    drawObjectShape(obj, pose, selected ? { stroke: '#f4c85b' } : {});
    drawLabel(obj.label, pose.x, Math.max(16, pose.y - obj.h / 2 - 18));
  }

  // pending recognised geometry (waiting for a spoken name)
  if (pendingGeometry) {
    const ghost = {
      ...pendingGeometry,
      color: '#f4c85b',
      kind: pendingGeometry.kind === 'scribble' ? 'ellipse' : pendingGeometry.kind,
    };
    drawObjectShape(ghost, { x: ghost.x, y: ghost.y, angle: ghost.angle || 0 }, { dashed: true, fill: 'rgba(244,200,91,0.25)', stroke: '#f4c85b' });
    drawLabel('say what this is…', ghost.x, Math.max(16, ghost.y - ghost.h / 2 - 18));
  }

  // in-progress strokes
  ctx.save();
  ctx.strokeStyle = 'rgba(251,249,243,0.95)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const drawStroke = (points) => {
    if (!points || points.length < 2) return;
    ctx.beginPath();
    points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.stroke();
  };
  for (const s of pendingStrokeGroups) drawStroke(s.points);
  if (currentStroke) drawStroke(currentStroke.points);
  ctx.restore();
}

let lastFrame = performance.now();
let loopErrorShown = false;
function loop(now) {
  try {
    physics.step(now);
    render();
  } catch (error) {
    if (!loopErrorShown) {
      loopErrorShown = true;
      console.error('SketchAlive frame error', error);
      logEntry('(error)', `Render loop hit a problem: ${error.message}`, { ok: false });
    }
  }
  lastFrame = now;
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
void lastFrame;

// ---------- Drawing & dragging ----------
function hitObject(point) {
  for (let i = scene.objects.length - 1; i >= 0; i -= 1) {
    const obj = scene.objects[i];
    const pose = currentPose(obj);
    const dx = point.x - pose.x;
    const dy = point.y - pose.y;
    const ex = Math.max(18, obj.w / 2 + 10);
    const ey = Math.max(18, obj.h / 2 + 10);
    if ((dx * dx) / (ex * ex) + (dy * dy) / (ey * ey) <= 1) return obj;
  }
  return null;
}

function pointInPolygon(point, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].x, yi = polygon[i].y;
    const xj = polygon[j].x, yj = polygon[j].y;
    const intersect = yi > point.y !== yj > point.y &&
      point.x < ((xj - xi) * (point.y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

let strokeTimer = null;
async function finalizeStrokes() {
  if (!pendingStrokeGroups.length) return;
  const strokes = pendingStrokeGroups;
  pendingStrokeGroups = [];
  const result = await recognizeStrokes(strokes.map((s) => ({ points: s.points })));
  const engineName = result.engine === 'shapes' ? 'Shapes' : 'fit fallback';
  setChip(chipShapes, `Shapes · ${engineName} ${result.ms.toFixed(0)}ms`, result.engine === 'shapes' ? 'ready' : undefined);
  if (result.scribbleHull) {
    const victims = scene.objects.filter((o) => pointInPolygon({ x: o.x, y: o.y }, result.scribbleHull));
    if (victims.length) {
      scene.snapshot();
      victims.forEach((o) => scene.deleteObject(o));
      physics.rebuild();
      refreshObjectList();
      logEntry('(scribble gesture)', `Erased ${victims.map((o) => o.label).join(', ')}.`, { ok: true });
    }
    return;
  }
  if (result.geometry) {
    pendingGeometry = { ...result.geometry, color: PALETTE[scene.objects.length % PALETTE.length] };
    refreshObjectList();
  }
}

canvas.addEventListener('pointerdown', (event) => {
  canvas.setPointerCapture(event.pointerId);
  const point = canvasPoint(event);
  const hit = hitObject(point);
  if (hit) {
    scene.selectedId = hit.id;
    scene.lastCreatedId = hit.id;
    selectedFromCanvas = true;
    drag = { id: hit.id, dx: point.x - hit.x, dy: point.y - hit.y, moved: false, startX: hit.x, startY: hit.y };
    refreshObjectList();
    return;
  }
  selectedFromCanvas = false;
  currentStroke = { points: [point], started: performance.now() };
});

canvas.addEventListener('pointermove', (event) => {
  const point = canvasPoint(event);
  if (drag) {
    if (!drag.moved && Math.hypot(point.x - (drag.startX + drag.dx), point.y - (drag.startY + drag.dy)) > 6) {
      scene.snapshot();
      drag.moved = true;
    }
    if (drag.moved) {
      const obj = scene.byId(drag.id);
      if (obj && !obj.behavior.includes('static') && obj.behavior !== 'anchor' && obj.behavior !== 'frozen' && obj.behavior !== 'orbiting') {
        physics.dragTo(obj.id, point.x - drag.dx, point.y - drag.dy);
      } else if (obj) {
        // statics move by editing the scene directly
        obj.x = point.x - drag.dx;
        obj.y = point.y - drag.dy;
        obj.homeX = obj.x;
        obj.homeY = obj.y;
        physics.rebuild();
      }
    }
    return;
  }
  if (!currentStroke) return;
  const last = currentStroke.points[currentStroke.points.length - 1];
  if (Math.hypot(point.x - last.x, point.y - last.y) >= 2.5) currentStroke.points.push(point);
});

canvas.addEventListener('pointerup', () => {
  if (drag) {
    const obj = scene.byId(drag.id);
    if (obj && drag.moved) { obj.homeX = obj.x; obj.homeY = obj.y; }
    drag = null;
    return;
  }
  if (!currentStroke) return;
  const stroke = currentStroke;
  currentStroke = null;
  if (stroke.points.length < 3) return;
  pendingStrokeGroups.push(stroke);
  clearTimeout(strokeTimer);
  strokeTimer = setTimeout(finalizeStrokes, 850);
});

canvas.addEventListener('pointercancel', () => {
  drag = null;
  currentStroke = null;
});

// ---------- Voice ----------
let transcribing = false;
micBtn.addEventListener('click', async () => {
  if (transcribing) return;
  if (recorder.recording) {
    micBtn.disabled = true;
    micLabel.textContent = 'Transcribing on your Mac…';
    micState.textContent = 'Sending audio to the local Voz backend (nothing leaves this network).';
    try {
      const blob = await recorder.stop();
      micBtn.setAttribute('aria-pressed', 'false');
      micLabel.textContent = 'Tap to speak';
      transcribing = true;
      const result = await transcribeAudio(blob);
      transcribing = false;
      setChip(chipVoz, `Voz · Mac backend ${result.ms}ms round-trip`, 'ready');
      micState.textContent = result.text ? `Heard: “${result.text}”` : 'Heard nothing clear — try again.';
      handleUtterance(result.text);
    } catch (error) {
      transcribing = false;
      micBtn.setAttribute('aria-pressed', 'false');
      micLabel.textContent = 'Tap to speak';
      micState.textContent = error.message;
      logEntry('(voice)', error.message, { ok: false });
    } finally {
      micBtn.disabled = false;
    }
    return;
  }
  try {
    await recorder.start();
    micBtn.setAttribute('aria-pressed', 'true');
    micLabel.textContent = 'Listening… tap again to finish';
    micState.textContent = 'Listening. Speak now — e.g. “This is a planet. Make the moon orbit it.”';
  } catch (error) {
    micState.textContent = error.message;
    logEntry('(microphone)', error.message, { ok: false });
  }
});

byId('typeForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = byId('typeInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  handleUtterance(text);
});

// ---------- Transport & templates ----------
byId('playBtn').addEventListener('click', () => {
  scene.running = !scene.running;
  refreshTransport();
});
byId('resetBtn').addEventListener('click', () => {
  handleUtterance('reset');
});
byId('undoBtn').addEventListener('click', () => {
  if (scene.undo()) {
    pendingGeometry = null;
    physics.rebuild();
    refreshObjectList();
    refreshTransport();
    logEntry('(undo)', 'Last change undone.', { ok: true });
  } else {
    logEntry('(undo)', 'Nothing to undo.', { ok: false });
  }
});
byId('clearBtn').addEventListener('click', () => {
  scene.clear();
  pendingGeometry = null;
  physics.rebuild();
  refreshObjectList();
  refreshTransport();
  logEntry('(clear)', 'Board cleared. Draw something new.', { ok: true });
});
byId('gravityBtn').addEventListener('click', () => {
  handleUtterance(scene.gravity === 0 ? 'turn on gravity' : 'turn off gravity');
});
document.querySelectorAll('[data-template]').forEach((btn) => {
  btn.addEventListener('click', () => applyTemplate(btn.dataset.template));
});

// ---------- Model status ----------
loadShapes((fraction) => {
  setChip(chipShapes, `Shapes · downloading model ${Math.round(fraction * 100)}%`);
}).then(() => {
  setChip(chipShapes, 'Shapes · ready (in-browser)', 'ready');
}).catch((error) => {
  console.warn('Shapes unavailable', error);
  setChip(chipShapes, 'Shapes · unavailable — geometric fit fallback', 'error');
});

fetchVoiceHealth().then((health) => {
  if (health.voz) setChip(chipVoz, 'Voz · Mac backend ready (da CLI)', 'ready');
  else setChip(chipVoz, 'Voz · backend missing — install Desert Ant CLI (`da`)', 'error');
}).catch(() => {
  setChip(chipVoz, 'Voz · backend unreachable (server.py /api)', 'error');
});
setChip(chipCmd, 'Commands · Parser v0 (Schemer is closed beta)');

refreshObjectList();
refreshTransport();
logEntry('SketchAlive ready', 'Draw a shape, then tap the mic and say what it should do.', { ok: true });

// Debug/testing handle (also handy from DevTools on the Portal).
window.SketchAlive = { scene, physics, handleUtterance, applyTemplate };
