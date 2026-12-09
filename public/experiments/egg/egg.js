const button = document.querySelector('#power');
const viewport = document.querySelector('#viewport');
const statusText = document.querySelector('#status');
let scene;
function stop(message) {
  scene?.remove();
  scene = undefined;
  button.textContent = 'Wake the egg ↗';
  statusText.textContent = message;
}
button.hidden = false;
button.addEventListener('click', () => {
  if (scene) {
    stop('Paused.');
    return;
  }
  const probe = document.createElement('canvas');
  const gl = probe.getContext('webgl2') || probe.getContext('webgl');
  if (!gl) {
    statusText.textContent = '3D is unavailable in this browser. You can still view the sculpture here.';
    return;
  }
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  scene = document.createElement('iframe');
  scene.title = 'The Egg, interactive 3D sculpture';
  scene.src = './runtime/';
  scene.tabIndex = -1;
  viewport.append(scene);
  button.textContent = 'Pause 3D';
  statusText.textContent = 'Drag to orbit. Scroll or pinch to zoom.';
});
window.addEventListener('message', event => {
  if (scene && event.origin === location.origin && event.source === scene.contentWindow && event.data === 'egg-context-lost') {
    stop('The 3D view stopped. You can wake it up again.');
  }
});
