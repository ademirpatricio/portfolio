// Roda depois do `vite build`.
// 1. Cria uma pasta com index.html para cada página e idioma, com o <head> certo
//    (title, description, canonical, hreflang, Open Graph, JSON-LD).
//    Assim o Google e o preview de redes sociais veem o idioma correto sem executar JS.
// 2. Gera sitemap.xml com hreflang e robots.txt.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { routes, languages } from '../src/i18n/routes.js'
import { buildSeo, htmlLang, absoluteUrl, SITE_URL } from '../src/i18n/seo.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const read = (p) => JSON.parse(readFileSync(join(root, p), 'utf-8'))
const data = Object.fromEntries(languages.map((l) => [l, read(`src/locales/${l}/seo.json`)]))

const template = readFileSync(join(dist, 'index.html'), 'utf-8')
const START = '<!-- SEO:START'
const END = '<!-- SEO:END -->'
if (!template.includes(START) || !template.includes(END)) throw new Error('Marcadores SEO não encontrados em index.html')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function headBlock(seo) {
  const m = (k, v, attr = 'name') => `    <meta ${attr}="${k}" content="${esc(v)}" />`
  const lines = [
    `${START} (gerado no build) -->`,
    `    <title>${esc(seo.title)}</title>`,
    m('title', seo.title),
    m('description', seo.description),
    m('robots', seo.robots),
    `    <link rel="canonical" href="${seo.canonical}" />`,
    ...seo.alternates.map((a) => `    <link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    m('og:type', 'website', 'property'),
    m('og:url', seo.canonical, 'property'),
    m('og:site_name', seo.siteName, 'property'),
    m('og:locale', seo.ogLocale, 'property'),
    ...seo.ogLocaleAlt.map((l) => m('og:locale:alternate', l, 'property')),
    m('og:title', seo.title, 'property'),
    m('og:description', seo.description, 'property'),
    m('og:image', seo.image, 'property'),
    m('og:image:width', 1200, 'property'),
    m('og:image:height', 630, 'property'),
    m('og:image:alt', seo.imageAlt, 'property'),
    m('twitter:card', 'summary_large_image'),
    m('twitter:site', '@ademir_patricio'),
    m('twitter:creator', '@ademir_patricio'),
    m('twitter:title', seo.title),
    m('twitter:description', seo.description),
    m('twitter:image', seo.image),
    `    <script type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`,
    `    ${END}`,
  ]
  return lines.join('\n')
}

let count = 0
for (const route of routes) {
  for (const lang of languages) {
    const seo = buildSeo(route.pt, lang, data)
    const [head] = template.split(START)
    const tail = template.slice(template.indexOf(END) + END.length)
    let html = head.replace(/\s+$/, '\n    ') + headBlock(seo) + tail
    html = html.replace(/<html lang="[^"]*"/, `<html lang="${htmlLang[lang]}"`)

    const path = route[lang]
    const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
    count++
  }
}

// sitemap com alternativas de idioma
const url = (route, lang) => {
  const alts = [
    ...languages.map((l) => `    <xhtml:link rel="alternate" hreflang="${htmlLang[l]}" href="${absoluteUrl(route[l])}" />`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(route.pt)}" />`,
  ].join('\n')
  const priority = route.pt === '/' ? '1.0' : route.pt === '/projetos' ? '0.9' : route.pt.startsWith('/projetos/') ? '0.7' : '0.8'
  return `  <url>\n    <loc>${absoluteUrl(route[lang])}</loc>\n${alts}\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes.flatMap((r) => languages.map((l) => url(r, l))).join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

console.log(`prerender: ${count} páginas, sitemap.xml e robots.txt`)
