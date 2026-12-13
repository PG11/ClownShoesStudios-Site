// Game sound: recorded music and attack sounds from Assets/, with synthesised
// chiptune sounds for everything else (and as a fallback if a file is missing).
// Browsers only allow sound after the first key press, so call audio.unlock() then.

// Music tracks (streamed, looped). Paths must match the files' exact case.
const MUSIC_FILES = {
  title: { url: 'Assets/music/Title/Pixelated Power Surge.mp3', gain: 1 },
  intro: { url: 'Assets/music/Intro/Victory Pixel.mp3', gain: 1 },
  level: { url: 'Assets/music/Country/Levelmusic.mp3', gain: 0.9 },
  boss: { url: 'Assets/music/Country/BossBattle.mp3', gain: 1 },
  jazz: { url: 'Assets/music/Jazz/Jazz.mp3', gain: 0.82 },
  rap: { url: 'Assets/music/rap/rap.mp3', gain: 0.9 },
};

// Recorded sound effects. offset skips silence at the start of a file; gain
// evens out the volumes (Markio's standard shot is recorded very quietly).
const SAMPLE_FILES = {
  shot: { url: 'Assets/SFX/Attacks/Markio/standard.mp3', gain: 5 },
  markioCharge: { url: 'Assets/SFX/Attacks/Markio/charging.mp3', gain: 0.6, offset: 0.28 },
  cheese: { url: 'Assets/SFX/Attacks/Davos/Standard.mp3', gain: 0.6, offset: 0.36 },
  cheesebig: { url: 'Assets/SFX/Attacks/Davos/ChargedAttack.mp3', gain: 0.85 },
};

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

function distortionCurve(amount) {
  const n = 1024;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
  }
  return curve;
}

export class Audio {
  constructor() {
    this.ctx = null;
    this.musicOn = true;
    this.musicPlaying = null;
    this._timer = null;
    this.samples = {}; // name -> AudioBuffer, once loaded
    this.loops = {}; // key -> { name, src, gain }
    this.tracks = {}; // music name -> { el, gain }
  }

  async _loadSamples() {
    await Promise.all(
      Object.entries(SAMPLE_FILES).map(async ([name, def]) => {
        try {
          const res = await fetch(encodeURI(def.url));
          if (!res.ok) throw new Error(res.status);
          this.samples[name] = await this.ctx.decodeAudioData(await res.arrayBuffer());
        } catch (e) {
          console.warn('Sound not loaded, using synth instead:', def.url, e);
        }
      })
    );
  }

  // Play a recorded sample. Returns false if it isn't loaded (use the synth).
  _playSample(name) {
    const buf = this.samples[name];
    if (!buf) return false;
    const def = SAMPLE_FILES[name];
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const g = this.ctx.createGain();
    g.gain.value = def.gain;
    src.connect(g).connect(this.sfxBus);
    src.start(0, def.offset || 0);
    return true;
  }

  // Keep a looping sample playing while 'name' is given for this key; pass
  // null to fade it out. Call every frame (cheap when nothing changes).
  setLoop(key, name) {
    if (!this.ctx) return;
    const cur = this.loops[key];
    if (cur && cur.name === name) return;
    if (cur) {
      const t = this.ctx.currentTime;
      cur.gain.gain.setValueAtTime(cur.gain.gain.value, t);
      cur.gain.gain.linearRampToValueAtTime(0, t + 0.08);
      cur.src.stop(t + 0.1);
      delete this.loops[key];
    }
    if (!name || !this.samples[name]) return;
    const def = SAMPLE_FILES[name];
    const src = this.ctx.createBufferSource();
    src.buffer = this.samples[name];
    src.loop = true;
    src.loopStart = def.offset || 0;
    src.loopEnd = src.buffer.duration;
    const g = this.ctx.createGain();
    g.gain.value = 0;
    g.gain.linearRampToValueAtTime(def.gain, this.ctx.currentTime + 0.1);
    src.connect(g).connect(this.sfxBus);
    src.start(0, def.offset || 0);
    this.loops[key] = { name, src, gain: g };
  }

  stopLoops() {
    for (const key of Object.keys(this.loops)) this.setLoop(key, null);
  }

  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      // music that was asked for before the browser would allow it
      if (this._currentTrack && this._currentTrack.el.paused) this._currentTrack.el.play().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.5;
    this.master.connect(this.ctx.destination);
    this.sfxBus = this.ctx.createGain();
    this.sfxBus.gain.value = 0.9;
    this.sfxBus.connect(this.master);
    this.musicBus = this.ctx.createGain();
    this.musicBus.gain.value = 0.38;
    this.musicBus.connect(this.master);
    this.drive = this.ctx.createWaveShaper();
    this.drive.curve = distortionCurve(120);
    this.drive.oversample = '4x';
    this.noiseBuf = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this._loadSamples();
    if (this._pendingMusic) this.playMusic(this._pendingMusic);
  }

  // Will the browser let us make a noise yet? Most want a key press or click
  // on the page first; some allow it straight away on sites you use a lot.
  async canPlay() {
    this.unlock();
    if (!this.ctx) return false;
    await Promise.race([this.ctx.resume().catch(() => {}), new Promise((ok) => setTimeout(ok, 300))]);
    return this.ctx.state === 'running';
  }

  // --- low level building blocks -----------------------------------------
  _tone(type, f0, f1, dur, vol, when = 0, bus = this.sfxBus) {
    const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(bus);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  _noise(dur, vol, when = 0, filterFreq = 4000, bus = this.sfxBus, type = 'lowpass') {
    const t = this.ctx.currentTime + when;
    const s = this.ctx.createBufferSource();
    s.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = filterFreq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(bus);
    s.start(t);
    s.stop(t + dur + 0.02);
  }

  // A distorted power chord: root + fifth + octave through a waveshaper.
  _powerChord(root, dur, vol, when = 0, bus = this.sfxBus) {
    const t = this.ctx.currentTime + when;
    const pre = this.ctx.createGain();
    pre.gain.value = 0.6;
    const shaper = this.ctx.createWaveShaper();
    shaper.curve = this.drive.curve;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2600;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.setValueAtTime(vol, t + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    pre.connect(shaper).connect(lp).connect(g).connect(bus);
    for (const [n, det] of [
      [root, -6],
      [root + 7, 5],
      [root + 12, 0],
    ]) {
      const o = this.ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = midi(n);
      o.detune.value = det;
      o.connect(pre);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
  }

  // --- sound effects ----------------------------------------------------------
  play(name) {
    if (!this.ctx) return;
    if (SAMPLE_FILES[name] && this._playSample(name)) return;
    switch (name) {
      case 'jump':
        this._tone('square', 300, 720, 0.16, 0.12);
        break;
      case 'stomp':
        this._tone('square', 520, 120, 0.12, 0.18);
        this._noise(0.08, 0.2, 0, 1500);
        break;
      case 'pick':
        this._tone('square', midi(83), midi(83), 0.06, 0.1);
        this._tone('square', midi(88), midi(88), 0.18, 0.1, 0.06);
        break;
      case 'bump':
        this._tone('triangle', 180, 90, 0.1, 0.35);
        break;
      case 'chord':
        this._powerChord(40, 0.32, 0.35);
        this._noise(0.12, 0.12, 0, 6000, this.sfxBus, 'highpass');
        break;
      case 'shot':
        this._powerChord(47, 0.14, 0.26);
        this._tone('square', 1400, 500, 0.1, 0.06);
        break;
      case 'cheese':
        this._noise(0.12, 0.25, 0, 1800, this.sfxBus, 'bandpass');
        this._tone('triangle', 500, 300, 0.1, 0.12);
        break;
      case 'cheesebig':
        this._noise(0.25, 0.35, 0, 900, this.sfxBus, 'bandpass');
        this._tone('triangle', 260, 120, 0.25, 0.25);
        break;
      case 'thud':
        this._tone('sine', 120, 50, 0.12, 0.5);
        break;
      case 'splat':
        this._noise(0.12, 0.3, 0, 1200);
        this._tone('square', 300, 80, 0.1, 0.12);
        break;
      case 'gunshot':
        this._noise(0.12, 0.35, 0, 5000);
        this._tone('square', 900, 120, 0.08, 0.1);
        break;
      case 'explode':
        this._noise(0.6, 0.6, 0, 900);
        this._tone('sine', 120, 30, 0.5, 0.6);
        break;
      case 'fuse':
        this._noise(0.3, 0.08, 0, 6000, this.sfxBus, 'highpass');
        break;
      case 'bellow':
        this._tone('sawtooth', 110, 70, 0.5, 0.35);
        this._tone('sawtooth', 112, 68, 0.5, 0.25);
        break;
      case 'clank':
        this._noise(0.15, 0.3, 0, 3000, this.sfxBus, 'bandpass');
        this._tone('square', 180, 120, 0.15, 0.12);
        this._tone('square', 270, 180, 0.12, 0.08, 0.06);
        break;
      case 'scratch':
        this._noise(0.12, 0.3, 0, 2200, this.sfxBus, 'bandpass');
        this._tone('sawtooth', 300, 900, 0.08, 0.08);
        this._tone('sawtooth', 900, 250, 0.1, 0.08, 0.09);
        break;
      case 'lasso':
        this._noise(0.35, 0.2, 0, 2500, this.sfxBus, 'bandpass');
        this._tone('triangle', 300, 700, 0.3, 0.1);
        break;
      case 'quake':
        this._noise(0.4, 0.5, 0, 500);
        this._tone('sine', 90, 35, 0.4, 0.7);
        break;
      case 'bossdie':
        this._noise(1.2, 0.5, 0, 1200);
        this._tone('sawtooth', 220, 40, 1.2, 0.35);
        this._tone('sine', 110, 30, 1.0, 0.6);
        break;
      case 'grunt':
        this._tone('square', 140, 90, 0.15, 0.1);
        break;
      case 'charge':
        // rising hum while the attack button is held
        this._tone('sawtooth', 110, 440, 0.65, 0.05);
        this._tone('square', 220, 880, 0.65, 0.03);
        break;
      case 'charged':
        this._tone('square', midi(88), midi(88), 0.08, 0.08);
        this._tone('square', midi(95), midi(95), 0.16, 0.08, 0.07);
        break;
      case 'bolt':
        this._powerChord(45, 0.55, 0.4);
        this._powerChord(52, 0.4, 0.25, 0.08);
        this._noise(0.4, 0.3, 0, 8000, this.sfxBus, 'highpass');
        break;
      case 'zap':
        this._noise(0.15, 0.25, 0, 3000);
        this._tone('square', 900, 200, 0.15, 0.1);
        break;
      case 'hurt':
        this._tone('square', 400, 90, 0.35, 0.18);
        break;
      case 'die':
        [72, 67, 63, 60, 55].forEach((n, i) => this._tone('square', midi(n), midi(n), 0.14, 0.14, i * 0.13));
        break;
      case 'throw':
        this._tone('triangle', 700, 1100, 0.08, 0.1);
        break;
      case 'checkpoint':
        [64, 67, 71, 76].forEach((n, i) => this._tone('square', midi(n), midi(n), 0.1, 0.1, i * 0.07));
        break;
      case 'powerup':
        [60, 64, 67, 72, 76, 79].forEach((n, i) => this._tone('sawtooth', midi(n), midi(n), 0.08, 0.1, i * 0.05));
        this._powerChord(110, 0.5, 0.14, 0.3);
        break;
      case 'airjump':
        this._tone('square', 420, 980, 0.12, 0.09);
        this._noise(0.1, 0.1, 0, 5000, this.sfxBus, 'highpass');
        break;
      case 'drum':
        this._tone('sine', 190, 50, 0.3, 0.5);
        this._noise(0.1, 0.25, 0, 1500);
        break;
      case 'steam':
        this._noise(0.6, 0.13, 0, 3500, this.sfxBus, 'highpass');
        break;
      case 'crumble':
        this._noise(0.35, 0.22, 0, 700);
        break;
      case 'door':
        this._tone('triangle', 160, 320, 0.25, 0.2);
        this._powerChord(82, 0.6, 0.14, 0.15);
        break;
      case 'cheer':
        // the crowd goes wild: a swell of filtered noise, and the opening chord
        for (let i = 0; i < 6; i++) this._noise(1.6, 0.07, i * 0.09, 900 + i * 260, this.sfxBus, 'bandpass');
        this._powerChord(40, 1.4, 0.4);
        break;
      case 'oneup':
        [76, 79, 88, 84, 86, 91].forEach((n, i) => this._tone('square', midi(n), midi(n), 0.09, 0.1, i * 0.08));
        break;
      case 'flag':
        this._tone('square', 200, 1200, 0.7, 0.1);
        break;
      case 'clear':
        [
          [45, 0],
          [45, 0.25],
          [48, 0.5],
          [50, 0.75],
          [52, 1.0],
        ].forEach(([n, w]) => this._powerChord(n, w === 1.0 ? 1.4 : 0.22, 0.32, w));
        this._noise(1.4, 0.15, 1.0, 5000, this.sfxBus, 'highpass');
        break;
      case 'select':
        this._tone('square', 660, 660, 0.05, 0.08);
        break;
      case 'start':
        this._powerChord(40, 0.7, 0.35);
        break;
      case 'pause':
        this._tone('square', 880, 440, 0.12, 0.08);
        break;
    }
  }

  // --- music: a tiny step sequencer with look-ahead scheduling ---------------
  // Original chiptune rock riffs. Each track: bpm, and per-16th-note lanes.
  playMusic(track) {
    if (!this.ctx) {
      this._pendingMusic = track;
      return;
    }
    if (this.musicPlaying === track) return;
    this.stopMusic();
    this.musicPlaying = track;
    if (!this.musicOn) return;
    if (MUSIC_FILES[track] && this._playTrack(track)) return;
    const song = SONGS[track];
    if (!song) return;
    const stepDur = 60 / song.bpm / 4;
    let step = 0;
    let next = this.ctx.currentTime + 0.05;
    const tick = () => {
      while (next < this.ctx.currentTime + 0.15) {
        this._scheduleStep(song, step, next - this.ctx.currentTime, stepDur);
        next += stepDur;
        step = (step + 1) % song.length;
      }
    };
    tick();
    this._timer = setInterval(tick, 40);
  }

  _scheduleStep(song, step, when, stepDur) {
    const bus = this.musicBus;
    const k = song.kick[step % song.kick.length];
    const s = song.snare[step % song.snare.length];
    const h = song.hat[step % song.hat.length];
    if (k === 'x') this._tone('sine', 150, 40, 0.18, 0.9, when, bus);
    if (s === 'x') {
      this._noise(0.14, 0.45, when, 3500, bus);
      this._tone('triangle', 220, 160, 0.08, 0.3, when, bus);
    }
    if (h === 'x') this._noise(0.03, 0.15, when, 7000, bus, 'highpass');
    const g = song.guitar[step];
    if (g !== null && g !== undefined) this._powerChord(g, stepDur * (song.sustain?.[step] || 1) * 0.95, 0.22, when, bus);
    const b = song.bass[step];
    if (b !== null && b !== undefined) this._tone('square', midi(b), midi(b), stepDur * 0.9, 0.12, when, bus);
    const l = song.lead?.[step];
    if (l !== null && l !== undefined) this._tone('square', midi(l), midi(l), stepDur * 1.8, 0.07, when, bus);
  }

  // Recorded music: an <audio> element streamed through the music bus.
  _playTrack(track) {
    let t = this.tracks[track];
    if (!t) {
      const def = MUSIC_FILES[track];
      const el = new window.Audio(encodeURI(def.url));
      el.loop = true;
      el.preload = 'auto';
      const gain = this.ctx.createGain();
      gain.gain.value = def.gain * FILE_MUSIC_GAIN;
      this.ctx.createMediaElementSource(el).connect(gain).connect(this.musicBus);
      t = this.tracks[track] = { el, gain, failed: false };
      el.addEventListener('error', () => {
        t.failed = true;
        console.warn('Music not loaded, using synth instead:', def.url);
        if (this.musicPlaying === track) {
          this.musicPlaying = null;
          this.playMusic(track);
        }
      });
    }
    if (t.failed) return false;
    t.el.currentTime = 0;
    t.el.play().catch(() => {});
    this._currentTrack = t;
    return true;
  }

  stopMusic() {
    if (this._timer) clearInterval(this._timer);
    this._timer = null;
    if (this._currentTrack) this._currentTrack.el.pause();
    this._currentTrack = null;
    this.musicPlaying = null;
  }

  toggleMusic() {
    this.musicOn = !this.musicOn;
    const track = this.musicPlaying || this._lastTrack;
    if (!this.musicOn) {
      this._lastTrack = this.musicPlaying;
      this.stopMusic();
    } else if (track) {
      this.playMusic(track);
    }
    return this.musicOn;
  }
}

// The recorded tracks are mastered much louder than the synth riffs were
// designed for, so they get their own level on top of the music bus.
const FILE_MUSIC_GAIN = 1.4;

// Helpers to write riffs compactly: notes as MIDI numbers, '-' = rest.
function seq(str, map) {
  return str.split(' ').map((t) => (t === '-' ? null : map[t] ?? Number(t)));
}

const N = { A: 45, C: 48, D: 50, E: 40, G: 43, a: 57, c: 60, d: 62, e: 64, g: 67 };

const SONGS = {
  // "Dusty Trail Boogie" (original): a chugging A-shuffle riff, two bars looped twice with a turnaround.
  level: (() => {
    const bar1 = 'A - A - A - C - A - A - D - C -';
    const bar2 = 'A - A - A - C - G - - - G - D -';
    const bar3 = 'A - A - A - C - A - A - D - C -';
    const bar4 = 'D - D - C - C - E - - - E - G -';
    const g = seq([bar1, bar2, bar3, bar4].join(' '), N);
    const bass = g.map((n) => (n === null ? null : n - 12));
    return {
      bpm: 132,
      length: 64,
      guitar: g,
      bass,
      kick: 'x-------x-x-----',
      snare: '----x-------x---',
      hat: 'x-x-x-x-x-x-x-x-',
      lead: [],
    };
  })(),
  // "Buckshot Breakdown" (original): fast, palm-muted E riff for the boss.
  boss: (() => {
    const bar1 = 'E - E E G - E E A - E E c - a -';
    const bar2 = 'E - E E G - E E D - D - C - D -';
    const g = seq([bar1, bar2, bar1, 'E - E E G - G G A - A - c - d -'].join(' '), N);
    return {
      bpm: 156,
      length: 64,
      guitar: g,
      bass: g.map((n) => (n === null ? null : n - 12)),
      kick: 'x---x---x---x-x-',
      snare: '----x-------x---',
      hat: 'x-x-x-x-x-x-x-x-',
    };
  })(),
  // --- World 2 and 3 placeholder tunes (original). Drop recorded tracks into
  // MUSIC_FILES to replace them.
  // Helper: steps -> array of length n, with notes at the given step indexes.
  // "Blue Note Boulevard": swung walking bass through ii-V-I-VI, sax-ish lead.
  jazz: (() => {
    const bassNotes = [38, 41, 45, 48, 43, 47, 50, 41, 36, 40, 43, 47, 45, 49, 52, 43];
    const bass = Array(64).fill(null);
    bassNotes.forEach((n, i) => (bass[i * 4] = n));
    const lead = Array(64).fill(null);
    [[0, 69], [3, 72], [6, 74], [10, 72], [14, 69], [16, 71], [19, 74], [22, 77], [26, 74], [32, 72], [35, 76], [38, 79], [42, 76], [48, 73], [51, 76], [54, 79], [58, 81]].forEach(([i, n]) => (lead[i] = n));
    return {
      bpm: 144,
      length: 64,
      guitar: [],
      bass,
      lead,
      kick: 'x---------------',
      snare: '----------x-----',
      hat: 'x--x-xx--x-xx--x', // swung ride
    };
  })(),
  // "Clockwork Showdown": fast minor bass ostinato for the piano robot.
  jazzboss: (() => {
    const bar = [38, null, 38, 50, null, 38, 48, null, 38, null, 46, null, 45, 44, 43, 42];
    const bass = [...bar, ...bar, ...bar.map((n) => (n ? n + 5 : n)), ...bar.map((n) => (n ? n + 7 : n))];
    const lead = Array(64).fill(null);
    [[0, 74], [2, 77], [4, 81], [6, 80], [8, 77], [16, 74], [18, 77], [20, 81], [22, 84], [24, 82], [32, 79], [34, 82], [36, 86], [40, 84], [48, 81], [50, 84], [52, 88], [56, 86]].forEach(([i, n]) => (lead[i] = n));
    return {
      bpm: 168,
      length: 64,
      guitar: [],
      bass,
      lead,
      kick: 'x---x---x---x---',
      snare: '----x-------x-xx',
      hat: 'x-xxx-xxx-xxx-xx',
    };
  })(),
  // "Block Party": a boom-bap beat with a sub bass and a little synth hook.
  rap: (() => {
    const bass = Array(64).fill(null);
    [[0, 33], [6, 33], [8, 36], [14, 31], [16, 33], [22, 33], [24, 38], [30, 36], [32, 33], [38, 33], [40, 36], [46, 31], [48, 29], [54, 31], [56, 33], [62, 36]].forEach(([i, n]) => (bass[i] = n));
    const lead = Array(64).fill(null);
    [[0, 69], [3, 72], [6, 69], [8, 67], [32, 69], [35, 72], [38, 74], [40, 72], [44, 69]].forEach(([i, n]) => (lead[i] = n));
    return {
      bpm: 92,
      length: 64,
      guitar: [],
      bass,
      lead,
      kick: 'x-----x-x-----x-',
      snare: '----x-------x---',
      hat: 'x-x-x-x-x-x-x-xx',
    };
  })(),
  // "Spindeck Showdown": heavier beat with power-chord stabs for the DJ.
  rapboss: (() => {
    const g = Array(64).fill(null);
    [[0, 45], [3, 45], [6, 48], [16, 43], [19, 43], [22, 46], [32, 45], [35, 45], [38, 48], [48, 41], [51, 43], [54, 44]].forEach(([i, n]) => (g[i] = n));
    const bass = g.map((n) => (n ? n - 12 : null));
    return {
      bpm: 100,
      length: 64,
      guitar: g,
      bass,
      lead: [],
      kick: 'x-x---x-x-x---x-',
      snare: '----x-------x--x',
      hat: 'xxxxxxxxxxxxxxxx',
    };
  })(),
  title: (() => {
    const g = seq('E - - - - - E - G - - - A - - - E - - - - - E - D - - - C - D -', N);
    return {
      bpm: 120,
      length: 32,
      guitar: g,
      sustain: g.map((n, i) => (n !== null && g[i + 1] === null ? 2 : 1)),
      bass: g.map((n) => (n === null ? null : n - 12)),
      kick: 'x-------x-------',
      snare: '----x-------x---',
      hat: 'x---x---x---x---',
    };
  })(),
};
