// Pardon Run — particle effects: feathers on a hit, dust on running steps,
// golden sparks when the bell rings. Small, cheap, cheerful.
export function createParticleEffects() {
  const particles = [];
  return {
    burst(x, y, kind, count) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 60 + Math.random() * 180;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 60,
          life: 0.6 + Math.random() * 0.5,
          age: 0,
          kind,
          size: 3 + Math.random() * 5,
        });
      }
    },
    update(dt) {
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 300 * dt;
        if (p.age >= p.life) particles.splice(i, 1);
      }
    },
    draw(ctx) {
      for (const p of particles) {
        const alpha = 1 - p.age / p.life;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.kind === 'feather' ? '#f2e2c0' : p.kind === 'spark' ? '#ffd65a' : '#c9a06a';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
  };
}
