
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/tutorial-angular/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/tutorial-angular"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 457, hash: '3b330ee4fb58af4e703e226919f1e01889969619154f661057e53c39431359aa', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 970, hash: '9e3b4995c396f1c4272e9acd0837e137d47fd7bc56ec721ed9f6d34d613a1522', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 19104, hash: 'ac52cf5c7ef656ac8ff6f1b6ea24420b1480a81bb0fbb1a8e23fd1ceebbf12ba', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
