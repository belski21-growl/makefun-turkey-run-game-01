// Pardon Run — on-screen prompts: short comic instructions that appear when
// they matter ("JUMP!", "HIDE ↓", "RUN!"). Feedback the player reads at a glance.
export function createPromptText() {
  let text = '';
  let timer = 0;
  let color = '#ffffff';
  return {
    show(message, seconds, promptColor) {
      text = message;
      timer = seconds || 1.4;
      color = promptColor || '#ffffff';
    },
    update(dt) {
      if (timer > 0) timer -= dt;
    },
    draw(ctx) {
      if (timer <= 0 || !text) return;
      ctx.save();
      ctx.globalAlpha = Math.min(1, timer * 2);
      ctx.font = 'bold 34px sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(0,0,0,0.6)';
      ctx.lineWidth = 6;
      ctx.strokeText(text, 640, 210);
      ctx.fillStyle = color;
      ctx.fillText(text, 640, 210);
      ctx.restore();
    },
    clear() {
      timer = 0;
      text = '';
    },
  };
}
