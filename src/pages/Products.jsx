import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

import Cta from '../components/layout/Cta'
import FadeIn from '../components/ui/FadeIn'
import Title from '../components/ui/Title'
import ProductCard from '../components/ui/ProductCard'

import { useProducts } from '../hooks/useProducts'
import { containerVariants } from '../utils/motion'

function Products() {
  const { t } = useTranslation('products')
  const products = useProducts()

  return (
    <>
    <section
      className="relative overflow-hidden bg-spacy-navy py-20 md:pt-50 md:pb-28
      bg-[url('./assets/images/services-bg.jpg')]
      bg-cover bg-center bg-no-repeat"
      id="products"
      aria-labelledby="products-title"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(100,101,247,0.12)_0%,transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-container px-6 md:px-12">
        <FadeIn className="mb-10 text-center md:mb-16">
          <Title
            span={t('page.eyebrow')}
            titleH2={t('page.heading')}
            content={t('page.content')}
          />
        </FadeIn>

        <motion.div
          className="grid grid-cols-1 gap-5 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </motion.div>
      </div>
    </section>
    <Cta />
    </>
  )
}

export default Products
