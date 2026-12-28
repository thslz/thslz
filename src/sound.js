// Efectos cortos sintetizados; apagados hasta que la persona los prende.
let ctx = null;
export const sound = {
  on: false,
  toggle() { this.on = !this.on; if (this.on) { ctx ||= new AudioContext(); ctx.resume(); this.play('hop'); } return this.on; },
  play(kind) {
    if (!this.on || !ctx) return;
    const [f0, f1, len, vol, type] = { hop: [260, 520, .14, .08, 'triangle'], land: [150, 60, .13, .16, 'sine'], bump: [210, 95, .11, .1, 'square'], glide: [420, 300, .35, .04, 'sine'], rise: [300, 460, .4, .04, 'sine'], tap: [520, 780, .1, .07, 'triangle'] }[kind];
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len);
  },
};
