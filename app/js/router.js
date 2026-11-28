const routes = new Map();

export function registerRoute(path, render) {
  routes.set(path, render);
}

export function getPath() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return hash.split('?')[0];
}

export function navigate(path) {
  location.hash = path;
}

export function startRouter(mount, onAfterRender) {
  async function render() {
    const path = getPath();
    const view = routes.get(path) || routes.get('404');
    mount.innerHTML = '';
    const node = await view({ path });
    mount.append(node);
    onAfterRender(path);
  }
  window.addEventListener('hashchange', render);
  render();
}
