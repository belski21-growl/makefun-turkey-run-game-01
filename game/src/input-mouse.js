// Pardon Run — mouse input: click the big on-screen buttons (start, restart)
// and click-to-jump anywhere on the play field. One job: pointer to intent.
export function createMouseInput(canvas, actions) {
  canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 1280;
    const y = ((event.clientY - rect.top) / rect.height) * 720;
    actions.click(x, y);
  });
  canvas.addEventListener('mousedown', (event) => {
    if (event.button !== 0) return;
    actions.pressField();
  });
}
