document.addEventListener('webglcontextlost', () => parent.postMessage('egg-context-lost', location.origin), true);
