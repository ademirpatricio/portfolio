import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

import { useLocalizedPath } from '../../hooks/useLang'
import { cardVariants } from '../../utils/motion'

function ProductCard({ image, tag, title, description, cta, badge, link, external }) {
  const lp = useLocalizedPath()

  const className =
    'group block h-full overflow-hidden rounded-card border border-white/5 bg-spacy-navy text-white'

  const content = (
    <>
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col gap-6 px-8 pb-8 pt-8 md:px-10 md:pb-10 md:pt-10">
        <div>
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-label font-medium uppercase text-orbit-cyan">{tag}</p>
            {badge && (
              <span className="rounded-btn border border-solar-gold/60 px-3 py-1 text-label font-medium uppercase text-solar-gold">
                {badge}
              </span>
            )}
          </div>
          <h3 className="mb-3 text-h4 font-bold">{title}</h3>
          <p className="text-small text-stellar-white">{description}</p>
        </div>

        <span className="text-small font-medium uppercase text-orbit-cyan transition group-hover:translate-x-1">
          {cta} ⇢
        </span>
      </div>
    </>
  )

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
    >
      {external ? (
        <a href={link} target="_blank" rel="noopener noreferrer" className={className}>
          {content}
        </a>
      ) : (
        <Link to={lp(link)} className={className}>
          {content}
        </Link>
      )}
    </motion.div>
  )
}

export default ProductCard
