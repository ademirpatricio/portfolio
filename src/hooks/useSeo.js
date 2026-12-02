import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { buildSeo } from '../i18n/seo'
import { toPtPath } from '../i18n/routes'
import { useLang } from './useLang'
import ptSeo from '../locales/pt/seo.json'
import enSeo from '../locales/en/seo.json'

const data = { pt: ptSeo, en: enSeo }

// Cria ou atualiza uma tag do <head>.
function setTag(selector, tag, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(tag)
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
}

// Atualiza title, description, canonical, hreflang, Open Graph e JSON-LD a cada troca de página.
export default function useSeo() {
  const { pathname } = useLocation()
  const lang = useLang()

  useEffect(() => {
    const seo = buildSeo(toPtPath(pathname), lang, data)

    document.title = seo.title
    document.documentElement.lang = seo.lang === 'en' ? 'en' : 'pt-BR'

    const meta = (key, value, attr = 'name') =>
      setTag(`meta[${attr}="${key}"]`, 'meta', { [attr]: key, content: value })

    meta('title', seo.title)
    meta('description', seo.description)
    meta('robots', seo.robots)
    meta('og:title', seo.title, 'property')
    meta('og:description', seo.description, 'property')
    meta('og:locale', seo.ogLocale, 'property')
    meta('og:image:alt', seo.imageAlt, 'property')
    meta('twitter:title', seo.title)
    meta('twitter:description', seo.description)

    // canonical, og:url e hreflang só existem em páginas conhecidas.
    document.head.querySelectorAll('link[rel="alternate"][hreflang], link[rel="canonical"]').forEach((el) => {
      if (!seo.known) el.remove()
    })
    if (seo.known) {
      setTag('link[rel="canonical"]', 'link', { rel: 'canonical', href: seo.canonical })
      meta('og:url', seo.canonical, 'property')
      seo.alternates.forEach(({ hreflang, href }) =>
        setTag(`link[rel="alternate"][hreflang="${hreflang}"]`, 'link', { rel: 'alternate', hreflang, href })
      )
    }

    const ld = document.head.querySelector('script[type="application/ld+json"]')
    if (ld) ld.textContent = JSON.stringify(seo.jsonLd)
  }, [pathname, lang])
}
