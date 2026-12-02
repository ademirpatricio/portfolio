// Dados de SEO sem dependência de React ou do navegador.
// É usado pelo hook useSeo (no navegador) e por scripts/prerender.mjs (no build).
import { routes, languages } from './routes.js'

export const SITE_URL = 'https://ademirpatricio.com.br'
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`

export const htmlLang = { pt: 'pt-BR', en: 'en' }
export const ogLocale = { pt: 'pt_BR', en: 'en_US' }

// "/en/about" fica "https://.../en/about/". A barra final é a URL real em hospedagem estática.
export const absoluteUrl = (path) => SITE_URL + (path === '/' ? '/' : path.replace(/\/+$/, '') + '/')

// Monta tudo que o <head> precisa para uma página.
// `data` é o conteúdo de seo.json de cada idioma: { pt, en }.
export function buildSeo(ptPath, lang, data) {
  const route = routes.find((r) => r.pt === ptPath)
  const copy = data[lang]
  const page = route && copy.pages[ptPath]
  const known = Boolean(page)
  const { title, description } = known ? page : copy.notFound

  return {
    known,
    lang,
    title,
    description,
    canonical: known ? absoluteUrl(route[lang]) : null,
    alternates: known
      ? [
          ...languages.map((l) => ({ hreflang: htmlLang[l], href: absoluteUrl(route[l]) })),
          { hreflang: 'x-default', href: absoluteUrl(route.pt) },
        ]
      : [],
    ogLocale: ogLocale[lang],
    ogLocaleAlt: languages.filter((l) => l !== lang).map((l) => ogLocale[l]),
    image: OG_IMAGE,
    imageAlt: copy.site.imageAlt,
    siteName: copy.site.name,
    robots: known ? 'index, follow' : 'noindex, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: copy.site.name,
      url: absoluteUrl(routes[0][lang]),
      image: OG_IMAGE,
      jobTitle: copy.site.jobTitle,
      description: copy.site.ldDescription,
      inLanguage: htmlLang[lang],
      knowsAbout: ['Product Design', 'UX Design', 'Design Systems', 'Front-End Development', 'UI Design'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Recife',
        addressRegion: 'Pernambuco',
        addressCountry: 'BR',
      },
      sameAs: [
        'https://www.linkedin.com/in/ademirpatricio/',
        'https://github.com/ademirpatricio',
        'https://www.instagram.com/ademir_patricio/',
        'https://www.behance.net/ademirpatricio',
      ],
    },
  }
}
