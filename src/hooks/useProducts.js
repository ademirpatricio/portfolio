import { useTranslation } from 'react-i18next'
import { products } from '../data/products'

// Produtos com tag, título, descrição e botão já no idioma atual.
// O texto fica em src/locales/<idioma>/products.json, indexado pelo "id".
export function useProducts() {
  const { t } = useTranslation('products')
  return products.map((p) => ({
    ...p,
    tag: t(`items.${p.id}.tag`),
    title: t(`items.${p.id}.title`),
    description: t(`items.${p.id}.description`),
    cta: t(`items.${p.id}.cta`),
    badge: p.badge ? t(`items.${p.id}.badge`) : null,
  }))
}
