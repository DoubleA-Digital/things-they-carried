import { defineConfig, type Plugin } from 'vite'

/**
 * Writes the whole page into index.html as static HTML (dev and build).
 * The production site ships no JavaScript, so nothing depends on scripts,
 * animation libraries, or scroll observers finishing.
 */
function staticPage(): Plugin {
  return {
    name: 'static-page',
    async transformIndexHtml(html, ctx) {
      const mod = ctx.server
        ? ((await ctx.server.ssrLoadModule('/src/render.ts')) as typeof import('./src/render.ts'))
        : await import('./src/render.ts')
      return html.replace('<!--page-->', mod.renderPage())
    },
  }
}

// base: './' keeps asset paths relative so the build works on GitHub Pages
// project URLs, Vercel, or a sub-folder.
export default defineConfig({
  base: './',
  plugins: [staticPage()],
  build: {
    // Transpile CSS for older Chromebooks and browsers.
    cssTarget: ['chrome61', 'edge18', 'firefox60', 'safari11'],
    target: ['es2015'],
    assetsInlineLimit: 0,
  },
  test: { include: ['tests/**/*.test.ts'] },
} as Parameters<typeof defineConfig>[0])
