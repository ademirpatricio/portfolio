// items: [{ title, text, href }]
// href vazio ou "#" deixa o cartão sem clique (link ainda não existe).
// narrow: limita a largura a 64rem, a mesma dos cartões centralizados de CaseCards.
// compact: cartões baixos, com a seta ao lado do título.
// scale: cartões sem fundo. A borda tem a mesma cor do fundo que aparece ao passar o mouse
//        (hover), e só a seta leva cor (fg). O título segue a cor do texto da página.
//        true usa a paleta padrão. Também aceita uma lista [{ fg, hover }], uma por item.
// image: imagem (PNG/WebP transparente) na coluna da esquerda. Título e cartões ficam na
//        coluna da direita, com os cartões empilhados, todos da mesma largura.
//        Em telas pequenas a imagem vem primeiro. Com image, os cartões ficam 2 por linha.
// featured (no item): com image, o cartão ocupa a linha inteira e ganha fundo claro, na cor da
//        borda. No hover usa tone.featuredHover, um tom um pouco mais escuro.

const SCALE = [
  { fg: '#4b4cb9', hover: '#f0f0fe' },
  { fg: '#4b4cb9', hover: '#f0f0fe' },
  { fg: '#4b4cb9', hover: '#f0f0fe' },
  { fg: '#4b4cb9', hover: '#f0f0fe' },
  { fg: '#4b4cb9', hover: '#f0f0fe' },
]

function CaseLinks({
  eyebrow,
  title,
  items = [],
  compact = false,
  scale = false,
  narrow = false,
  image,
  imageAlt = '',
}) {
  const palette = Array.isArray(scale) ? scale : SCALE

  const header = (
    <>
      <p className="text-label font-medium uppercase tracking-widest text-orbit-cyan mb-4">
        {eyebrow}
      </p>
      {title && <h2 className="text-h3 font-bold text-white mb-10">{title}</h2>}
    </>
  )

  const grid = (
    <div className={image ? 'grid grid-cols-1 gap-3 sm:grid-cols-2' : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-5'}>
      {items.map((item, i) => {
        const ready = item.href && item.href !== '#'
        const tone = scale
          ? palette[items.length > 1 ? Math.round((i * (palette.length - 1)) / (items.length - 1)) : 0]
          : null
        const featured = Boolean(image && item.featured)
        const style = tone
          ? {
              '--hover-bg': featured ? tone.featuredHover || tone.hover : tone.hover,
              borderColor: tone.hover,
              ...(featured ? { backgroundColor: tone.hover } : {}),
            }
          : undefined
        const arrowStyle = tone ? { color: tone.fg } : undefined

        const className = [
          'flex h-full rounded-card border transition-colors',
          featured ? 'sm:col-span-2' : '',
          scale ? '' : 'border-white-10 bg-white-10',
          compact ? 'flex-col gap-1 px-5 py-4' : 'flex-col justify-between p-6',
        ].join(' ')

        const arrow = (
          <span className="text-small font-medium uppercase text-orbit-cyan" style={arrowStyle}>
            {ready ? '⇢' : '···'}
          </span>
        )

        const content = compact ? (
          <>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-h4 font-bold text-white">{item.title}</h3>
              {arrow}
            </div>
            <p className="text-small text-white-60">{item.text}</p>
          </>
        ) : (
          <>
            <div>
              <h3 className="text-h4 font-bold text-white mb-2">{item.title}</h3>
              <p className="text-small text-white-60">{item.text}</p>
            </div>
            <span className="mt-8">{arrow}</span>
          </>
        )

        // Cartão ainda sem link: apagado e sem reação ao mouse
        const hoverClass = scale ? 'hover:bg-[var(--hover-bg)]' : 'hover:border-white-25'

        return ready ? (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${className} ${hoverClass}`}
            style={style}
          >
            {content}
          </a>
        ) : (
          <div
            key={item.title}
            className={`${className} opacity-60 ${scale ? 'cursor-not-allowed' : ''}`}
            style={style}
          >
            {content}
          </div>
        )
      })}
    </div>
  )

  return (
    <section className="px-6 md:px-12 max-w-container mx-auto py-16">
      <div className={narrow ? 'max-w-5xl mx-auto' : ''}>
        {image ? (
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-12">
            <img src={image} alt={imageAlt} className="h-auto w-full" loading="lazy" />
            <div>
              {header}
              {grid}
            </div>
          </div>
        ) : (
          <>
            {header}
            {grid}
          </>
        )}
      </div>
    </section>
  )
}

export default CaseLinks
