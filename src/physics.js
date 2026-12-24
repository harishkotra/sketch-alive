'use strict';

import Matter from 'matter-js';

const { Engine, Bodies, Body, Composite, Constraint } = Matter;

function isStaticBehavior(behavior) {
  return behavior === 'static' || behavior === 'anchor' || behavior === 'frozen';
}

/**
 * Matter.js world derived from the scene graph. Rebuilt wholesale whenever
 * the scene changes structurally; per-tick it only steps and drives orbits.
 */
export class Physics {
  constructor(scene) {
    this.scene = scene;
    this.engine = Engine.create({ enableSleeping: false });
    this.bodies = new Map();
    this.constraints = new Map();
    this.lastTimestamp = performance.now();
    this.rebuild();
  }

  rebuild() {
    const { scene } = this;
    Composite.clear(this.engine.world, false);
    this.bodies.clear();
    this.constraints.clear();
    this.engine.gravity.x = 0;
    this.engine.gravity.y = scene.gravity;

    for (const obj of scene.objects) {
      const body = this.makeBody(obj);
      if (body) {
        this.bodies.set(obj.id, body);
        Composite.add(this.engine.world, body);
      }
    }
    for (const link of scene.links) {
      const a = this.bodies.get(link.aId);
      if (!a) continue;
      const opts = {
        bodyA: a,
        pointA: { x: 0, y: 0 },
        length: link.length,
        stiffness: link.stiffness,
        damping: 0.08,
        render: { visible: false },
      };
      if (link.bId) {
        const b = this.bodies.get(link.bId);
        if (!b) continue;
        opts.bodyB = b;
        opts.pointB = { x: 0, y: 0 };
      } else if (link.anchor) {
        opts.pointA = { x: 0, y: 0 };
        opts.worldB = link.anchor;
        // Constraint with world anchor: pin via a static body at the anchor.
        const anchorBody = Bodies.circle(link.anchor.x, link.anchor.y, 3, {
          isStatic: true, collisionFilter: { group: -1, category: 0x0002, mask: 0 },
        });
        opts.bodyB = anchorBody;
        opts.pointB = { x: 0, y: 0 };
        Composite.add(this.engine.world, anchorBody);
      }
      const constraint = Constraint.create(opts);
      this.constraints.set(link.id, constraint);
      Composite.add(this.engine.world, constraint);
    }
  }

  makeBody(obj) {
    const common = {
      angle: obj.angle || 0,
      restitution: obj.restitution ?? 0.1,
      friction: 0.08,
      frictionAir: obj.frictionAir ?? 0.008,
      frictionStatic: 0.4,
      chamfer: { radius: 4 },
      label: obj.id,
    };
    let body = null;
    const orbiting = obj.behavior === 'orbiting';
    if (orbiting) {
      common.isStatic = false;
      common.ignoreGravity = true;
    } else if (isStaticBehavior(obj.behavior)) {
      common.isStatic = true;
    }
    switch (obj.kind) {
      case 'ellipse':
        // Matter 0.20 removed Bodies.ellipse; a circle body with the average
        // radius keeps physics stable while rendering stays elliptical.
        body = Bodies.circle(obj.x, obj.y, Math.max(8, (obj.w + obj.h) / 4), common);
        break;
      case 'rectangle':
        body = Bodies.rectangle(obj.x, obj.y, Math.max(10, obj.w), Math.max(8, obj.h), common);
        break;
      case 'line':
        body = Bodies.rectangle(obj.x, obj.y, Math.max(16, obj.w), 12, common);
        break;
      case 'triangle':
        body = Bodies.polygon(obj.x, obj.y, 3, Math.max(12, obj.w / 2), common);
        break;
      case 'pentagon':
        body = Bodies.polygon(obj.x, obj.y, 5, Math.max(12, obj.w / 2), common);
        break;
      case 'hexagon':
        body = Bodies.polygon(obj.x, obj.y, 6, Math.max(12, obj.w / 2), common);
        break;
      case 'diamond':
        body = Bodies.polygon(obj.x, obj.y, 4, Math.max(12, obj.w / 2), common);
        break;
      default:
        body = Bodies.circle(obj.x, obj.y, Math.max(8, (obj.w + obj.h) / 4), common);
    }
    if (orbiting) Body.setStatic(body, false);
    return body;
  }

  syncGravity() {
    this.engine.gravity.y = this.scene.gravity;
  }

  driveOrbits(dtSeconds) {
    for (const obj of this.scene.objects) {
      if (obj.behavior !== 'orbiting' || !obj.orbitOfId) continue;
      const center = this.scene.byId(obj.orbitOfId);
      const body = this.bodies.get(obj.id);
      if (!center || !body) continue;
      const cx = body.position.x; // keep own reference fresh below
      void cx;
      const centerBody = this.bodies.get(center.id);
      const centerX = centerBody ? centerBody.position.x : center.x;
      const centerY = centerBody ? centerBody.position.y : center.y;
      obj.orbitAngle += (obj.orbitSpeed || 0.8) * dtSeconds;
      const x = centerX + Math.cos(obj.orbitAngle) * obj.orbitRadius;
      const y = centerY + Math.sin(obj.orbitAngle) * obj.orbitRadius;
      const vx = -Math.sin(obj.orbitAngle) * obj.orbitSpeed * obj.orbitRadius * dtSeconds;
      const vy = Math.cos(obj.orbitAngle) * obj.orbitSpeed * obj.orbitRadius * dtSeconds;
      Body.setPosition(body, { x, y });
      Body.setVelocity(body, { x: vx * 60, y: vy * 60 });
      Body.setAngle(body, body.angle + obj.orbitSpeed * dtSeconds * 0.4);
    }
  }

  step(now) {
    this.syncGravity();
    const dtMs = Math.min(50, Math.max(0, now - this.lastTimestamp));
    this.lastTimestamp = now;
    if (!this.scene.running) return;
    // Fixed timestep: deterministic on any refresh rate, no Matter delta warnings.
    this.driveOrbits(1 / 60);
    void dtMs;
    Engine.update(this.engine, 1000 / 60);
  }

  bodyFor(id) {
    return this.bodies.get(id) || null;
  }

  dragTo(id, x, y) {
    const body = this.bodies.get(id);
    if (!body) return;
    Body.setPosition(body, { x, y });
    Body.setVelocity(body, { x: 0, y: 0 });
    Body.setAngularVelocity(body, 0);
  }

  resetVelocities() {
    for (const body of this.bodies.values()) {
      Body.setVelocity(body, { x: 0, y: 0 });
      Body.setAngularVelocity(body, 0);
    }
  }
}
