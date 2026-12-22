import { readFile, writeFile } from 'node:fs/promises'
import { render, structuredData } from '../dist-ssr/entry-server.js'

const file = new URL('../dist/index.html', import.meta.url)
const template = await readFile(file, 'utf8')
if (!template.includes('<!--app-html-->') || !template.includes('</head>')) {
  throw new Error('Missing prerender placeholders in index.html')
}
const markup = await render()
const json = JSON.stringify(structuredData).replaceAll('<', '\\u003c')
const html = template
  .replace('</head>', () => `  <script type="application/ld+json">${json}</script>\n  </head>`)
  .replace('<!--app-html-->', () => markup)

await writeFile(file, html)
console.log('Prerendered portfolio and service metadata in dist/index.html')
