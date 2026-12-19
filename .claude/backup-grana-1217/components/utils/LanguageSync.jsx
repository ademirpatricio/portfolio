import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLang } from '../../hooks/useLang'
import useSeo from '../../hooks/useSeo'

// Mantém o i18n, o <html lang> e o SEO alinhados com a URL.
function LanguageSync() {
  const lang = useLang()
  const { i18n } = useTranslation()

  useSeo()

  useEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang)
  }, [lang, i18n])

  return null
}

export default LanguageSync
