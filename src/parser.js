'use strict';

/**
 * Parser v0 — deterministic grammar that turns a transcript into the same
 * structured command JSON Schemer will eventually produce. It is not a
 * simulated AI: every field below is extracted from the words actually said,
 * and anything unrecognised comes back as intent "unknown" for the UI to
 * report honestly. Swap this module for Schemer behind the same shape when
 * early access arrives; nothing downstream changes.
 *
 * Command shape:
 * {
 *   intent: 'create'|'modify'|'delete'|'connect'|'set_gravity'|'set_running'|'reset'|'unknown',
 *   targetRef: 'last'|'selected'|{label:string}|null,
 *   targetRef2: {label:string}|null,
 *   label: string|null,
 *   properties: { behavior?, orbitOfRef?, orbitSpeed?, orbitSpeedFactor?,
 *                 restitution?, restitutionFactor?, gravity?, running? },
 *   engine: 'parser-v0', raw: string
 * }
 */

const BEHAVIORS = [
  [/bounce|bouncy|springy/, { behavior: 'bouncy', restitution: 0.85 }],
  [/ground|floor|platform|wall|bridge/, { behavior: 'static' }],
  [/\bplanet\b/, { behavior: 'anchor' }],
  [/\b(star|sun)\b/, { behavior: 'anchor' }],
  [/\bmoon\b/, { behavior: 'orbiting' }],
  [/orbit/, { behavior: 'orbiting' }],
  [/pendulum|swing|hang/, { behavior: 'pendulum' }],
  [/float/, { behavior: 'float' }],
  [/freeze|frozen|stop moving|stay still/, { behavior: 'frozen' }],
];

const LABEL_NOUNS = [
  'planet', 'moon', 'star', 'sun', 'ball', 'ground', 'floor', 'platform',
  'box', 'square', 'circle', 'rectangle', 'triangle', 'pendulum', 'bob',
  'weight', 'wheel', 'rocket', 'earth',
];

function clean(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripArticle(phrase) {
  return phrase.replace(/^(a|an|the)\s+/, '').trim();
}

function cleanLabel(phrase) {
  return stripArticle(
    String(phrase || '')
      .replace(/^(its|their|his|her)\s+/, '')
      .replace(/\s+(please|now)$/, '')
      .trim(),
  );
}

function extractLabel(text) {
  // Clause-based first: "This is its moon. Make it orbit the planet."
  // must label the moon, not the planet mentioned later.
  const clauses = text.split(/[.,;]|\band then\b|\bthen\b/).map((c) => c.trim()).filter(Boolean);
  for (const clause of clauses) {
    let m = clause.match(/^(?:this is|that is|it's|it is)\s+(.+)$/);
    if (m) {
      const label = cleanLabel(m[1].replace(/\s+(?:and\s+)?(?:make|let)\b.*$/, ''));
      if (label && label.length <= 32) return label;
    }
    m = clause.match(/\b(?:call|name) (?:it|this)(?:\s+the)?\s+([a-z][a-z ]*?)$/);
    if (m) return cleanLabel(m[1]);
    m = clause.match(/\bmake (?:this|it|the) ([a-z]+)\b/);
    if (m && LABEL_NOUNS.includes(m[1])) return m[1];
  }
  // Fallback: the first known noun that appears in the sentence wins.
  let best = null;
  let bestIndex = Infinity;
  for (const noun of LABEL_NOUNS) {
    const idx = text.search(new RegExp(`\\b${noun}\\b`));
    if (idx >= 0 && idx < bestIndex) {
      best = noun;
      bestIndex = idx;
    }
  }
  return best;
}

function behaviorProps(text, label) {
  const out = {};
  const lab = label ? stripArticle(label) : '';
  const isGroundLike = ['ground', 'floor', 'platform', 'wall', 'bridge'].includes(lab);
  // Explicit action verbs win over the object's own noun class:
  // "make this ball bounce on the ground" -> bouncy, not static.
  if (/freeze|frozen|stop moving|stay still/.test(text)) out.behavior = 'frozen';
  if (/bounce|bouncy|springy/.test(text) && !out.behavior) {
    out.behavior = 'bouncy';
    out.restitution = 0.85;
  }
  if (!out.behavior && isGroundLike) out.behavior = 'static';
  if (!out.behavior && (lab === 'planet' || lab === 'star' || lab === 'sun' || lab === 'earth')) {
    out.behavior = 'anchor';
  }
  if (/orbit/.test(text) || lab === 'moon') out.behavior = 'orbiting';
  if (/pendulum|swing|\bhang\b/.test(text) || lab === 'pendulum') out.behavior = 'pendulum';
  if (/float/.test(text) && !out.behavior) out.behavior = 'float';
  void BEHAVIORS;
  return out;
}

/** "the moon" / "moon" / "it" / "this" after make/let -> a target reference. */
function extractTarget(text) {
  let m = text.match(/\b(?:make|let|turn|delete|remove|erase|hang|attach|connect)\s+(?:the\s+)?([a-z][a-z ]*?)(?:\s+(?:orbit|bounce|swing|float|stop|stay|faster|slower|more|less|bouncy)\b| faster| slower|$)/);
  if (m) {
    const ref = stripArticle(m[1].trim());
    if (ref === 'it' || ref === 'this' || ref === 'that') return 'last';
    if (ref) return { label: ref };
  }
  m = text.match(/\b(?:make|let)\s+(it|this|that)\b/);
  if (m) return 'last';
  if (/\bdelete\b|\bremove\b|\berase\b/.test(text)) {
    m = text.match(/\b(?:delete|remove|erase)\s+(?:the\s+)?([a-z][a-z ]*?)(?:\s+(?:please|now)\b|$)/);
    if (m) return { label: stripArticle(m[1].trim()) };
  }
  return null;
}

function speedProps(text) {
  const props = {};
  if (/\btwice as fast\b|double (?:the )?speed/.test(text)) props.orbitSpeedFactor = 2;
  else if (/half (?:the )?speed/.test(text)) props.orbitSpeedFactor = 0.5;
  else if (/\bfaster\b|\bquicker\b/.test(text)) props.orbitSpeedFactor = 1.6;
  else if (/\bslower\b/.test(text)) props.orbitSpeedFactor = 0.625;
  const absolute = text.match(/(?:speed|orbit|rate)(?:\s+to)?\s+(1?\d(?:\.\d+)?)\b/);
  if (absolute && !props.orbitSpeedFactor) props.orbitSpeed = Number(absolute[1]);
  return props;
}

export function parseCommand(rawText, context = {}) {
  const text = clean(rawText);
  const base = { targetRef: null, targetRef2: null, label: null, properties: {}, engine: 'parser-v0', raw: String(rawText || '') };
  if (!text) return { ...base, intent: 'unknown' };

  // Gravity first: "turn off gravity" must not be read as a target named gravity.
  if (/\bgravity\b/.test(text)) {
    if (/off|zero|no gravity|float away/.test(text)) {
      return { ...base, intent: 'set_gravity', properties: { gravity: 0 } };
    }
    if (/on|restore|back/.test(text) && !/\d/.test(text)) {
      return { ...base, intent: 'set_gravity', properties: { gravity: 1 } };
    }
    const m = text.match(/(\d+(?:\.\d+)?)\s*(%|percent)?/);
    if (m) {
      let value = Number(m[1]);
      if (m[2] || value > 2) value = value / 100;
      return { ...base, intent: 'set_gravity', properties: { gravity: value } };
    }
    return { ...base, intent: 'set_gravity', properties: { gravity: 1 } };
  }

  if (/\b(pause|freeze time)\b/.test(text) || text === 'stop') {
    return { ...base, intent: 'set_running', properties: { running: false } };
  }
  if (/\b(play|resume)\b/.test(text)) {
    return { ...base, intent: 'set_running', properties: { running: true } };
  }
  if (/\breset\b/.test(text)) return { ...base, intent: 'reset', properties: {} };

  if (/\b(delete|remove|erase)\b/.test(text)) {
    return { ...base, intent: 'delete', targetRef: extractTarget(text) || 'last' };
  }

  // Connect / pendulum: "connect the ball to the planet", "hang the bob", "make X swing"
  const connectMatch = text.match(/(?:connect|attach|hang|tie)\s+(.+?)(?:\s+(?:to|from|under|on)\s+(.+))?$/);
  const swingMatch = text.match(/make\s+(.+?)\s+(?:swing|pendulum)/);
  if (connectMatch) {
    const targetRef = extractTarget(text) || { label: stripArticle(connectMatch[1].trim().split(' ')[0]) };
    const props = { behavior: 'pendulum', ...speedProps(text) };
    const ref2 = connectMatch[2] ? { label: stripArticle(connectMatch[2].trim().replace(/\b(please|now)$/, '')) } : null;
    return { ...base, intent: 'connect', targetRef, targetRef2: ref2, properties: props };
  }
  if (swingMatch && !context.hasPending) {
    return { ...base, intent: 'connect', targetRef: extractTarget(text) || 'last', properties: { behavior: 'pendulum' } };
  }

  const label = extractLabel(text);
  const props = { ...behaviorProps(text, label), ...speedProps(text) };
  if (/\bmore bouncy\b|bounce more/.test(text)) { props.restitutionFactor = 1.5; delete props.restitution; }
  if (/\bless bouncy\b|bounce less/.test(text)) { props.restitutionFactor = 0.6; delete props.restitution; }

  // Orbit relation: "make the moon orbit the planet"
  const orbitMatch = text.match(/orbit\s+(?:around\s+)?(?:the\s+)?([a-z][a-z ]*?)(?:\s+(?:faster|slower)\b|$)/);
  if (orbitMatch) {
    const refLabel = stripArticle(orbitMatch[1].trim());
    if (!['faster', 'slower', 'quicker'].includes(refLabel)) props.orbitOfRef = { label: refLabel };
  }
  else if (props.behavior === 'orbiting') props.orbitOfRef = 'auto';

  const targetRef = extractTarget(text);

  if (context.hasPending && (label || props.behavior || /\bmake this\b/.test(text))) {
    return { ...base, intent: 'create', targetRef: { label: label || 'it' }, label, properties: props };
  }
  if (targetRef || props.behavior || props.orbitSpeedFactor || props.orbitSpeed) {
    return {
      ...base,
      intent: 'modify',
      targetRef: targetRef || (label ? { label } : 'last'),
      label,
      properties: props,
    };
  }
  if (label) {
    return { ...base, intent: context.hasPending ? 'create' : 'modify', targetRef: { label }, label, properties: props };
  }
  return { ...base, intent: 'unknown' };
}
