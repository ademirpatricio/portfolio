import { useRef } from 'react'
import PropTypes from 'prop-types'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

// Imagem de fundo com efeito parallax: desce mais devagar que o conteúdo.
// Fica dentro de uma seção `relative overflow-hidden`.
// A imagem é 20% mais alta que a seção, para nunca abrir fresta no topo.
// `speed` é a fração do scroll que a imagem acompanha (0.25 = 25%).
const BLEED = 1.2
const TOP = '-10%' // metade do excesso, para centralizar a imagem

function ParallaxBg({ src, speed = 0.25, className = '' }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  // Progresso de 0 a 1 enquanto a seção sai da tela pelo topo.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${(speed / BLEED) * 100}%`])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <motion.img
        src={src}
        alt=""
        className={`absolute left-0 w-full will-change-transform ${className}`}
        style={{
          top: TOP,
          height: `${BLEED * 100}%`,
          y: reduceMotion ? 0 : y,
        }}
      />
    </div>
  )
}

ParallaxBg.propTypes = {
  src: PropTypes.string.isRequired,
  speed: PropTypes.number,
  className: PropTypes.string,
}

export default ParallaxBg
