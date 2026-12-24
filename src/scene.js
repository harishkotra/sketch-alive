'use strict';

/**
 * Scene graph: the source of truth. Physics bodies are derived from it.
 * Every command goes through validate + apply here before anything moves.
 */

export const BEHAVIORS = ['dynamic', 'static', 'anchor', 'bouncy', 'orbiting', 'pendulum', 'float', 'frozen'];
const INTENTS = ['create', 'modify', 'delete', 'connect', 'set_gravity', 'set_running', 'reset'];

let counter = 0;
function nextId(prefix) {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function normalizeLabel(label) {
  return String(label || '')
    .toLowerCase()
    .replace(/^(a|an|the)\s+/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/s$/, '');
}

export class Scene {
  constructor() {
    this.objects = [];
    this.links = [];
    this.gravity = 1;
    this.running = true;
    this.selectedId = null;
    this.lastCreatedId = null;
    this.undoStack = [];
  }

  snapshot() {
    this.undoStack.push(JSON.stringify({
      objects: this.objects,
      links: this.links,
      gravity: this.gravity,
      running: this.running,
      selectedId: this.selectedId,
      lastCreatedId: this.lastCreatedId,
    }));
    if (this.undoStack.length > 50) this.undoStack.shift();
  }

  undo() {
    const raw = this.undoStack.pop();
    if (!raw) return false;
    const state = JSON.parse(raw);
    this.objects = state.objects;
    this.links = state.links;
    this.gravity = state.gravity;
    this.running = state.running;
    this.selectedId = state.selectedId;
    this.lastCreatedId = state.lastCreatedId;
    return true;
  }

  byId(id) {
    return this.objects.find((o) => o.id === id) || null;
  }

  labels() {
    return this.objects.map((o) => o.label);
  }

  resolveRef(ref) {
    if (!ref || ref === 'last') {
      return this.byId(this.selectedId) || this.byId(this.lastCreatedId) ||
        this.objects[this.objects.length - 1] || null;
    }
    if (ref === 'selected') return this.byId(this.selectedId);
    const wanted = normalizeLabel(ref.label || ref);
    if (!wanted || wanted === 'it' || wanted === 'this' || wanted === 'that') {
      return this.byId(this.selectedId) || this.byId(this.lastCreatedId) || null;
    }
    const exact = this.objects.filter((o) => normalizeLabel(o.label) === wanted);
    if (exact.length === 1) return exact[0];
    const partial = this.objects.filter((o) =>
      normalizeLabel(o.label).includes(wanted) || wanted.includes(normalizeLabel(o.label)));
    return partial.length === 1 ? partial[0] : null;
  }

  resolveOrbitCenter(ref, orbiter) {
    if (ref && ref !== 'auto') {
      const found = this.resolveRef(ref);
      if (found && found.id !== orbiter.id) return found;
    }
    const preferred = this.objects.find((o) =>
      o.id !== orbiter.id && /planet|earth/i.test(o.label)) ||
      this.objects.find((o) =>
        o.id !== orbiter.id && (o.behavior === 'anchor' || /star|sun/i.test(o.label)));
    if (preferred) return preferred;
    const statik = this.objects.find((o) => o.id !== orbiter.id && (o.behavior === 'static' || o.behavior === 'frozen'));
    return statik || null;
  }

  createObject(geometry, props = {}, label) {
    const obj = {
      id: nextId('obj'),
      label: label || geometry.kind || 'object',
      kind: geometry.kind || 'ellipse',
      x: geometry.x, y: geometry.y,
      homeX: geometry.x, homeY: geometry.y,
      w: Math.max(16, geometry.w || 80),
      h: Math.max(16, geometry.h || 80),
      angle: geometry.angle || 0,
      relPoints: geometry.relPoints || null,
      behavior: 'dynamic',
      restitution: 0.1,
      frictionAir: 0.008,
      orbitOfId: null,
      orbitSpeed: 0.8,
      orbitRadius: 0,
      orbitAngle: 0,
      color: geometry.color || '#f4c85b',
    };
    if (obj.kind === 'rectangle' || obj.kind === 'line') obj.behavior = 'static';
    this.applyProps(obj, props, { isNew: true });
    this.objects.push(obj);
    this.lastCreatedId = obj.id;
    this.selectedId = obj.id;
    return obj;
  }

  applyProps(obj, props, opts = {}) {
    const applied = [];
    if (props.behavior) {
      if (!BEHAVIORS.includes(props.behavior)) throw new Error(`Unknown behavior "${props.behavior}"`);
      obj.behavior = props.behavior;
      applied.push(`behavior ${props.behavior}`);
      if (props.behavior === 'bouncy') obj.restitution = 0.85;
      if (props.behavior === 'float') { obj.frictionAir = 0.09; obj.restitution = 0.25; }
      if (props.behavior === 'dynamic' || props.behavior === 'bouncy') obj.frictionAir = 0.008;
    }
    if (typeof props.restitution === 'number') {
      obj.restitution = clamp(props.restitution, 0, 0.98);
      applied.push(`bounciness ${obj.restitution.toFixed(2)}`);
    }
    if (typeof props.restitutionFactor === 'number') {
      obj.restitution = clamp(Math.max(0.15, obj.restitution) * props.restitutionFactor, 0, 0.98);
      applied.push(`bounciness ${obj.restitution.toFixed(2)}`);
    }
    if (typeof props.orbitSpeed === 'number') {
      obj.orbitSpeed = clamp(props.orbitSpeed, 0.05, 6);
      applied.push(`orbit speed ${obj.orbitSpeed.toFixed(2)} rad/s`);
    }
    if (typeof props.orbitSpeedFactor === 'number') {
      obj.orbitSpeed = clamp((obj.orbitSpeed || 0.8) * props.orbitSpeedFactor, 0.05, 6);
      applied.push(`orbit speed ${obj.orbitSpeed.toFixed(2)} rad/s`);
    }
    if (props.behavior === 'orbiting' || props.orbitOfRef) {
      const center = this.resolveOrbitCenter(props.orbitOfRef || 'auto', obj);
      if (!center) throw new Error('I need a planet or anchor object for that to orbit');
      obj.orbitOfId = center.id;
      obj.orbitRadius = Math.max(44, Math.hypot(obj.x - center.x, obj.y - center.y));
      obj.orbitAngle = Math.atan2(obj.y - center.y, obj.x - center.x);
      applied.push(`orbiting ${center.label}`);
    }
    if (props.behavior === 'pendulum' && !opts.isNew) {
      // Link creation is handled by the connect intent; behavior marks intent.
      applied.push('swinging');
    }
    return applied;
  }

  connectObject(obj, target, props = {}) {
    this.links = this.links.filter((l) => l.aId !== obj.id);
    const anchor = target
      ? null
      : { x: obj.x, y: Math.max(24, obj.y - Math.max(160, obj.h * 2)) };
    const link = {
      id: nextId('link'),
      aId: obj.id,
      bId: target ? target.id : null,
      anchor,
      length: target
        ? Math.max(30, Math.hypot(obj.x - target.x, obj.y - target.y))
        : Math.hypot(obj.x - anchor.x, obj.y - anchor.y),
      stiffness: 0.92,
    };
    this.links.push(link);
    obj.behavior = 'pendulum';
    if (props.orbitSpeedFactor) {
      obj.orbitSpeed = clamp((obj.orbitSpeed || 0.8) * props.orbitSpeedFactor, 0.05, 6);
    }
    return link;
  }

  deleteObject(obj) {
    this.objects = this.objects.filter((o) => o.id !== obj.id);
    this.links = this.links.filter((l) => l.aId !== obj.id && l.bId !== obj.id);
    if (this.selectedId === obj.id) this.selectedId = null;
    if (this.lastCreatedId === obj.id) this.lastCreatedId = null;
    for (const o of this.objects) {
      if (o.orbitOfId === obj.id) { o.orbitOfId = null; if (o.behavior === 'orbiting') o.behavior = 'dynamic'; }
    }
  }

  /**
   * Validate and execute one interpreted command.
   * ctx: { pendingGeometry } — geometry from the latest recognised stroke.
   * Returns { ok, message }.
   */
  applyCommand(cmd, ctx = {}) {
    if (!cmd || !INTENTS.includes(cmd.intent)) {
      return { ok: false, message: `I didn't understand that as a command. Try naming an object or a behavior.` };
    }
    const props = cmd.properties || {};
    try {
      if (cmd.intent === 'set_gravity') {
        this.snapshot();
        this.gravity = clamp(Number(props.gravity ?? 1), 0, 2);
        return { ok: true, message: this.gravity === 0 ? 'Gravity off — everything floats.' : `Gravity set to ${this.gravity.toFixed(2)}.` };
      }
      if (cmd.intent === 'set_running') {
        this.snapshot();
        this.running = Boolean(props.running);
        return { ok: true, message: this.running ? 'Physics running.' : 'Physics paused.' };
      }
      if (cmd.intent === 'reset') {
        this.snapshot();
        for (const o of this.objects) {
          o.x = o.homeX; o.y = o.homeY; o.angle = o.angle || 0;
          if (o.orbitOfId) {
            const c = this.byId(o.orbitOfId);
            if (c) o.orbitAngle = Math.atan2(o.y - c.y, o.x - c.x);
          }
        }
        this.running = true;
        return { ok: true, message: 'Scene reset to where you drew it.' };
      }
      if (cmd.intent === 'create') {
        if (!ctx.pendingGeometry) {
          return { ok: false, message: 'Draw the shape first, then tell me what it is.' };
        }
        this.snapshot();
        const label = cmd.label || ctx.pendingGeometry.kind || 'object';
        const obj = this.createObject(ctx.pendingGeometry, props, label);
        return { ok: true, message: `Created ${obj.label} (${obj.behavior}).`, createdId: obj.id };
      }
      if (cmd.intent === 'delete') {
        const obj = this.resolveRef(cmd.targetRef);
        if (!obj) return { ok: false, message: `I couldn't find that object. On the board: ${this.labels().join(', ') || 'nothing'}.` };
        this.snapshot();
        const label = obj.label;
        this.deleteObject(obj);
        return { ok: true, message: `Removed ${label}.` };
      }
      if (cmd.intent === 'connect') {
        const obj = this.resolveRef(cmd.targetRef);
        if (!obj) return { ok: false, message: `I couldn't find that object. On the board: ${this.labels().join(', ') || 'nothing'}.` };
        const target = cmd.targetRef2 ? this.resolveRef(cmd.targetRef2) : null;
        this.snapshot();
        this.connectObject(obj, target, props);
        return { ok: true, message: target ? `${obj.label} now swings from ${target.label}.` : `${obj.label} now hangs and swings.` };
      }
      // modify
      const obj = this.resolveRef(cmd.targetRef);
      if (!obj) {
        return { ok: false, message: `I couldn't find "${(cmd.targetRef && cmd.targetRef.label) || 'that object'}". On the board: ${this.labels().join(', ') || 'nothing'}.` };
      }
      this.snapshot();
      const applied = this.applyProps(obj, props);
      if (props.behavior === 'pendulum') this.connectObject(obj, null, props);
      this.selectedId = obj.id;
      return { ok: true, message: applied.length ? `${obj.label}: ${applied.join(', ')}.` : `${obj.label} — nothing changed (try “faster”, “bounce”, or “freeze”).` };
    } catch (error) {
      return { ok: false, message: error.message };
    }
  }

  clear() {
    this.snapshot();
    this.objects = [];
    this.links = [];
    this.selectedId = null;
    this.lastCreatedId = null;
  }
}
