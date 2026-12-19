// items: [{ title, text, image, imageAlt, caption }]
// Imagem à esquerda e texto à direita. No celular, o texto vem primeiro.

function CaseDecisaoImagem({ eyebrow, title, items = [] }) {
  return (
    <section className="px-6 md:px-12 max-w-container mx-auto py-16">
      <p className="text-label font-medium uppercase tracking-widest text-orbit-cyan mb-4">
        {eyebrow}
      </p>
      {title && <h2 className="text-h3 font-bold text-white mb-12">{title}</h2>}

      <div className="space-y-10">
        {items.map((item) => (
          <div
            key={item.title}
            className="grid grid-cols-1 items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16"
          >
            <div className="md:order-2">
              <h3 className="text-h4 font-bold text-white mb-4">{item.title}</h3>
              <p className="text-body text-white-60">{item.text}</p>
            </div>

            <figure className="md:order-1">
              <img
                src={item.image}
                alt={item.imageAlt}
                className="w-full rounded-card object-cover"
                loading="lazy"
              />
              {item.caption && (
                <figcaption className="text-small text-white-50 mt-3">{item.caption}</figcaption>
              )}
            </figure>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CaseDecisaoImagem
