import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FaGraduationCap } from 'react-icons/fa6'

import Container from '../../layout/Container'
import FadeIn from '../../ui/FadeIn'
import certCesar from '../../../assets/about/cert-cesar.jpg'
import certTera from '../../../assets/about/cert-tera.jpg'
import { cardVariants, containerVariants } from '../../../utils/motion'

// Textos ficam em src/locales/<idioma>/about.json (education.items.<key>)
// image: miniatura do certificado. Sem "image", aparece o ícone de formação.
// file: PDF em public/certificados/. Sem "file", o item não mostra o link.
const education = [
  { key: 'uninassau' },
  { key: 'cesar', image: certCesar, file: '/certificados/certificado-cesar-gestao-de-produtos-digitais.pdf' },
  { key: 'tera', image: certTera, file: '/certificados/certificado-tera-claude-para-product-managers.pdf' },
]

function AboutEducation() {
  const { t } = useTranslation('about')

  return (
    <section className="bg-midnight-deep pb-20 md:pb-28">
      <Container>

        <FadeIn className="mb-12">
          <span className="mb-6 inline-flex items-center gap-2.5
          text-span text-orbit-cyan text-neon">
            {t('education.eyebrow')}
          </span>
          <h2 className="text-h2 font-bold text-white mb-6">
            {t('education.title')}
          </h2>
        </FadeIn>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {education.map((item, index) => (
            <motion.article
              key={item.key}
              variants={cardVariants}
              className={`grid grid-cols-1 gap-4 py-7 md:grid-cols-[200px_1fr] md:gap-10
                ${index !== education.length - 1 ? 'border-b border-white/10' : ''}`}
            >
              <div className="flex items-center gap-4">
                {item.image ? (
                  <img
                    src={item.image}
                    alt=""
                    className="h-20 w-20 rounded-icon object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-20 w-20 shrink-0 items-center justify-center
                    rounded-icon bg-spacy-navy"
                  >
                    <FaGraduationCap className="text-3xl text-orbit-cyan" />
                  </div>
                )}
                <div>
                  <p className="text-small font-medium text-orbit-cyan">
                    {t(`education.items.${item.key}.period`)}
                  </p>
                  <p className="mt-1 text-body font-semibold text-white">
                    {t(`education.items.${item.key}.school`)}
                  </p>
                </div>
              </div>
              <div>
                <p className="mb-1 text-h4 font-medium text-white">
                  {t(`education.items.${item.key}.title`)}
                </p>
                <p className="text-body font-light text-stellar-white">
                  {t(`education.items.${item.key}.description`)}
                </p>
                {item.file && (
                  <a
                    href={item.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-small font-medium uppercase
                    text-orbit-cyan transition hover:opacity-80"
                  >
                    {t('education.certificate')} ⇢
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>

      </Container>
    </section>
  )
}

export default AboutEducation
