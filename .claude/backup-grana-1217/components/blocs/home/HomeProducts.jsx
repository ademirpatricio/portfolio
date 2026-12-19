import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

import Title from '../../ui/Title'
import FadeIn from '../../ui/FadeIn'
import Button from '../../ui/Button'
import ProductCard from '../../ui/ProductCard'

import { useProducts } from '../../../hooks/useProducts'
import { containerVariants } from '../../../utils/motion'

function HomeProducts() {
  const { t } = useTranslation('products')
  const products = useProducts()

  return (
    <section
      className="relative bg-midnight-deep py-10 md:py-28"
      id="products"
      aria-labelledby="products-title"
    >
      <div className="mx-auto max-w-container px-6 md:px-12">
        <FadeIn className="mb-10 text-center md:mb-16">
          <Title
            span={t('home.eyebrow')}
            titleH2={t('home.title')}
            content={t('home.content')}
          />
        </FadeIn>

        <motion.div
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </motion.div>

        <FadeIn className="mt-10 text-center md:mt-16">
          <Button variant="secondary" href="/produtos" size="md">
            {t('home.more')}
          </Button>
        </FadeIn>
      </div>
    </section>
  )
}

export default HomeProducts
