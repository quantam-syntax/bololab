(function () {
  'use strict';
  const version = '18.3.1';
  const packages = [
    `react@${version}/umd/react.production.min.js`,
    `react-dom@${version}/umd/react-dom.production.min.js`
  ];
  const providers = [
    packagePath => `https://unpkg.com/${packagePath}`,
    packagePath => `https://cdn.jsdelivr.net/npm/${packagePath}`
  ];

  function addScript(url) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url;
      script.crossOrigin = 'anonymous';
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error(`Could not load ${url}`));
      };
      document.head.appendChild(script);
    });
  }

  async function loadPackage(packagePath) {
    for (const provider of providers) {
      try {
        await addScript(provider(packagePath));
        return;
      } catch { /* Try the next public CDN. */ }
    }
    throw new Error(`React dependency unavailable: ${packagePath}`);
  }

  async function boot() {
    try {
      for (const packagePath of packages) await loadPackage(packagePath);
    } catch (error) {
      console.warn(error.message);
    }
    await addScript('src/react-ui.js');
  }

  boot().catch(error => console.warn('React enhancement could not start:', error.message));
})();
