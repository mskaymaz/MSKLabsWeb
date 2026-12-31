import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';
import fs from 'fs';

function getHtmlInputs() {
  const inputs: Record<string, string> = {};

  // 1. Root HTML files
  const rootFiles = fs.readdirSync(__dirname);
  for (const file of rootFiles) {
    if (file.endsWith('.html')) {
      const name = file === 'index.html' ? 'main' : file.replace('.html', '');
      inputs[name] = path.resolve(__dirname, file);
    }
  }

  // 2. Subdirectories with HTML: admin, blog, apps, ramazan
  const subdirs = ['admin', 'blog', 'apps', 'ramazan'];
  for (const dir of subdirs) {
    const dirPath = path.resolve(__dirname, dir);
    if (fs.existsSync(dirPath)) {
      const files = fs.readdirSync(dirPath);
      for (const file of files) {
        if (file.endsWith('.html')) {
          const key = `${dir}_${file.replace('.html', '').replace(/[^a-zA-Z0-9_]/g, '_')}`;
          inputs[key] = path.resolve(dirPath, file);
        }
      }
    }
  }

  return inputs;
}

function copyStaticAssetsPlugin(): Plugin {
  return {
    name: 'copy-static-assets-plugin',
    closeBundle() {
      const outDir = path.resolve(__dirname, 'dist');

      const copyDir = (src: string, dest: string) => {
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, { recursive: true, force: true });
        }
      };

      const copyFile = (src: string, dest: string) => {
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, dest);
        }
      };

      // 1. Static assets directory (assets/js, assets/css, assets/data, assets/img)
      copyDir(path.resolve(__dirname, 'assets'), path.resolve(outDir, 'assets'));

      // 2. Top-level img and media directories
      copyDir(path.resolve(__dirname, 'img'), path.resolve(outDir, 'img'));
      copyDir(path.resolve(__dirname, 'media'), path.resolve(outDir, 'media'));

      // 2b. Ramazan Ajandası static books, assets, and location data (untouched verbatim copy)
      copyDir(path.resolve(__dirname, 'ramazan', 'assets'), path.resolve(outDir, 'ramazan', 'assets'));
      copyDir(path.resolve(__dirname, 'ramazan', 'data'), path.resolve(outDir, 'ramazan', 'data'));
      copyDir(path.resolve(__dirname, 'ramazan', 'kitap'), path.resolve(outDir, 'ramazan', 'kitap'));

      // 3. Blog auxiliary scripts and assets (blog.js, comments.js, etc.)
      const blogDir = path.resolve(__dirname, 'blog');
      const distBlogDir = path.resolve(outDir, 'blog');
      if (fs.existsSync(blogDir)) {
        if (!fs.existsSync(distBlogDir)) fs.mkdirSync(distBlogDir, { recursive: true });
        for (const file of fs.readdirSync(blogDir)) {
          if (file.endsWith('.js') || file.endsWith('.json')) {
            copyFile(path.resolve(blogDir, file), path.resolve(distBlogDir, file));
          }
        }
        if (fs.existsSync(path.resolve(distBlogDir, 'blog.html'))) {
          copyFile(path.resolve(distBlogDir, 'blog.html'), path.resolve(distBlogDir, 'index.html'));
        }
      }

      // 4. Root static metadata files
      const rootFiles = ['announcements.json', 'CNAME', 'robots.txt', 'manifest.json', 'favicon.ico', 'ads.txt', 'sitemap.xml', '_redirects'];
      for (const f of rootFiles) {
        copyFile(path.resolve(__dirname, f), path.resolve(outDir, f));
      }

      // 5. 9-language pure static HTML directories (verbatim copy, untouched by Vite)
      const langs = ['ar', 'de', 'en', 'es', 'fr', 'id', 'ms', 'ru', 'tr'];
      for (const lang of langs) {
        copyDir(path.resolve(__dirname, lang), path.resolve(outDir, lang));
      }
    }
  };
}

function adminRewritePlugin(): Plugin {
  return {
    name: 'admin-rewrite-plugin',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) {
          const urlPath = req.url.split('?')[0];
          if (urlPath === '/admin' || urlPath === '/admin/' || (urlPath.startsWith('/admin/') && !urlPath.includes('.') && !urlPath.startsWith('/admin/modules/'))) {
            const query = req.url.includes('?') ? '?' + req.url.split('?')[1] : '';
            const target = '/admin/index.html' + query;
            req.url = target;
            (req as any).originalUrl = target;
          }
        }
        next();
      });
    }
  };
}

function blogRewritePlugin(): Plugin {
  return {
    name: 'blog-rewrite-plugin',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) {
          const urlPath = req.url.split('?')[0];
          const isBlogRoute = /^\/blog(?:\/|$)/.test(urlPath) && !urlPath.includes('.');
          if (isBlogRoute) {
            const query = req.url.includes('?') ? '?' + req.url.split('?')[1] : '';
            const slug = urlPath.replace(/^\/blog\/?/, '').replace(/\/$/, '');
            const candidate = slug ? path.resolve(__dirname, 'blog', `${slug}.html`) : '';
            const target = (candidate && fs.existsSync(candidate))
              ? `/blog/${slug}.html${query}`
              : `/blog/blog.html${query}`;
            req.url = target;
            (req as any).originalUrl = target;
          }
        }
        next();
      });
    }
  };
}

function ramazanRewritePlugin(): Plugin {
  return {
    name: 'ramazan-rewrite-plugin',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) {
          const urlPath = req.url.split('?')[0];
          const query = req.url.includes('?') ? '?' + req.url.split('?')[1] : '';
          if (urlPath === '/imsakiye' || urlPath === '/imsakiye/') {
            req.url = '/ramazan/imsakiye.html' + query;
            (req as any).originalUrl = req.url;
          } else if (/^\/ramazan(?:\/|$)/.test(urlPath) && !urlPath.includes('.')) {
            const slug = urlPath.replace(/^\/ramazan\/?/, '').replace(/\/$/, '');
            const candidate = slug ? path.resolve(__dirname, 'ramazan', `${slug}.html`) : '';
            const target = (candidate && fs.existsSync(candidate))
              ? `/ramazan/${slug}.html${query}`
              : `/ramazan/index.html${query}`;
            req.url = target;
            (req as any).originalUrl = target;
          }
        }
        next();
      });
    }
  };
}

function legacyTrRedirectPlugin(): Plugin {
  const LANG_PREFIX_RE = /^\/(ar|de|en|es|fr|id|ms|ru|tr)(\/|$)/i;
  const EXCLUDE_RE = /^\/(api|admin|assets|img|media|src|node_modules|@vite|@fs|@id|__vite_ping|ramazan\/(kitap|assets|data)|blog\/[^/]+\.(js|json)|robots\.txt|sitemap\.xml|ads\.txt|manifest\.json|favicon\.ico|sw\.js|workbox-)/i;
  const STATIC_EXT_RE = /\.(js|mjs|ts|tsx|css|png|jpg|jpeg|gif|svg|ico|webp|woff2?|ttf|eot|json|xml|txt|map|pdf|webmanifest)$/i;

  return {
    name: 'legacy-tr-redirect-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) return next();
        const qIdx = req.url.indexOf('?');
        const urlPath = qIdx === -1 ? req.url : req.url.slice(0, qIdx);
        const query = qIdx === -1 ? '' : req.url.slice(qIdx);

        if (urlPath === '/' || urlPath === '/index.html') {
          res.writeHead(302, { Location: `/tr/${query}` });
          res.end();
          return;
        }
        if (LANG_PREFIX_RE.test(urlPath) || EXCLUDE_RE.test(urlPath) || STATIC_EXT_RE.test(urlPath)) {
          return next();
        }
        res.writeHead(302, { Location: `/tr${urlPath}${query}` });
        res.end();
      });
    },
  };
}

export default defineConfig({
  server: {
    port: 5174,
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8787',
        changeOrigin: true
      },
      '/__r2_prayer': {
        target: 'https://media.msklabs.org',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/__r2_prayer/, '/prayer/2027/cities')
      }
    }
  },
  plugins: [
    react(),
    legacyTrRedirectPlugin(),
    adminRewritePlugin(),
    blogRewritePlugin(),
    ramazanRewritePlugin(),
    copyStaticAssetsPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: null,
      devOptions: {
        enabled: false
      },
      includeAssets: ['favicon.ico', 'pwa-192x192.png', 'pwa-512x512.png', 'img/MSKLabs_favicon.png'],
      manifest: false,
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        maximumFileSizeToCacheInBytes: 15 * 1024 * 1024
      }
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: getHtmlInputs(),
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          icons: ['lucide-react']
        }
      }
    }
  }
});
