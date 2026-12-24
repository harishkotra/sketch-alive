'use strict';

/**
 * Voice capture: Portal/mic audio is recorded in the browser and sent only
 * to the private local backend (server.py on this machine), where Desert
 * Ant's Voz CLI transcribes it on the Mac. Nothing leaves the local network.
 */

/** True on Android browsers (incl. Meta Portal Chrome), where requesting
 *  the microphone hands the foreground to the Portal OS home app. */
export function isAndroidBrowser() {
  return /Android/i.test(navigator.userAgent || '');
}

function pickRecorderMime() {
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4', ''];
  for (const mime of candidates) {
    if (mime && typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return '';
}

export class VoiceRecorder {
  constructor() {
    this.stream = null;
    this.recorder = null;
    this.chunks = [];
    this.recording = false;
  }

  supported() {
    return Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== 'undefined');
  }

  async start() {
    if (!this.supported()) throw new Error('This browser has no microphone recording support. Type commands in the box instead.');
    if (!window.isSecureContext) {
      throw new Error('Open SketchAlive over HTTPS or localhost so the browser allows the microphone.');
    }
    // The first request may sit on the browser's permission prompt for a
    // while, and on Meta Portal the OS-level mic must also be unmuted or
    // the promise never resolves — time out with guidance instead of
    // hanging on "Listening…" forever.
    const streamPromise = navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true },
      video: false,
    });
    const timeout = new Promise((_, reject) => {
      setTimeout(() => reject(new Error(
        'The microphone never answered. On Meta Portal: unmute the mic in Portal device settings, allow the Chrome prompt, then tap speak again — or type commands below.',
      )), 60000);
    });
    this.stream = await Promise.race([streamPromise, timeout]);
    const mimeType = pickRecorderMime();
    this.recorder = new MediaRecorder(this.stream, mimeType ? { mimeType } : undefined);
    this.chunks = [];
    this.recorder.ondataavailable = (event) => {
      if (event.data && event.data.size) this.chunks.push(event.data);
    };
    this.recorder.start(250);
    this.recording = true;
  }

  stop() {
    return new Promise((resolve, reject) => {
      if (!this.recorder || this.recorder.state === 'inactive') {
        this.closeStream();
        reject(new Error('Recording did not start.'));
        return;
      }
      const mimeType = this.recorder.mimeType || 'audio/webm';
      this.recorder.onstop = () => {
        const blob = new Blob(this.chunks, { type: mimeType });
        this.closeStream();
        this.recording = false;
        if (!blob.size) reject(new Error('I did not hear anything. Try again closer to the Portal.'));
        else resolve(blob);
      };
      this.recorder.stop();
    });
  }

  closeStream() {
    if (this.stream) this.stream.getTracks().forEach((t) => t.stop());
    this.stream = null;
    this.recorder = null;
  }
}

/** Send one utterance to the local Voz backend. Returns {text, words, ms, processingSec}. */
export async function transcribeAudio(blob) {
  const started = performance.now();
  const ext = /mp4/i.test(blob.type) ? 'mp4' : /ogg/i.test(blob.type) ? 'ogg' : 'webm';
  const form = new FormData();
  form.append('audio', blob, `utterance.${ext}`);
  let response;
  try {
    response = await fetch('/api/sketch-alive/transcribe', { method: 'POST', body: form });
  } catch (error) {
    throw new Error('Could not reach the local transcription backend. Is server.py running?');
  }
  const payload = await response.json().catch(() => ({}));
  const ms = Math.round(performance.now() - started);
  if (!response.ok) {
    throw new Error(payload.error || `Transcription backend failed (${response.status}).`);
  }
  return { text: payload.text || '', words: payload.words || [], ms, processingSec: payload.processingSec };
}

/** Check the local backend: { voz: boolean, ffmpeg: boolean } */
export async function fetchVoiceHealth() {
  const response = await fetch('/api/sketch-alive/health', { cache: 'no-store' });
  if (!response.ok) throw new Error(`health ${response.status}`);
  return response.json();
}
