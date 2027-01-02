// Puts each page's real text inside #root, so crawlers that don't run JavaScript (most AI ones) can read it.
// React replaces it on load, so the page looks the same. Runs after build:live; also: node prerender.mjs
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

const here = fileURLToPath(new URL('.', import.meta.url))
const routes = ['', 'customers', 'google-business', 'websites', 'seo', 'motion', 'tenders', 'google-ads', 'ai', 'design', 'enquiry-forms', 'booking', 'quote-desk', 'care', 'about', 'partners']
const server = await createServer({ root: here, mode: 'live', appType: 'custom', logLevel: 'error', server: { middlewareMode: true, ws: false } })
for (const slug of routes) {
  const location = { pathname: slug ? `/${slug}/` : '/' }
  globalThis.location = location
  globalThis.window = { location, matchMedia: () => ({ matches: false }) }
  server.moduleGraph.invalidateAll() // App reads the path when it loads
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const file = new URL(`../${slug ? slug + '/' : ''}index.html`, import.meta.url)
  const html = fs.readFileSync(file, 'utf8')
  const out = html.replace(/<div id="root">[\s\S]*<\/div>(?=\s*<\/body>)/, () => `<div id="root">${renderToString(createElement(App))}</div>`)
  if (!out.includes('<h1')) throw new Error('no heading rendered for ' + location.pathname)
  fs.writeFileSync(file, out)
}
await server.close()
console.log('prerendered', routes.length)
