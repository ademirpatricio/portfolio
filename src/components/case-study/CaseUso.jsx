// Depoimento de quem usou, mais um número e os pedidos de usuários.
// numberLabelStrong: trecho em negrito no fim do texto do número.
// numberImage: ilustração ao lado do número (PNG transparente).
// tones: [frase, número, pedidos]. Cores de fundo de cada caixa. Quando vem, as bordas somem.

function CaseUso({
  eyebrow,
  title,
  quote,
  quoteNote,
  number,
  numberLabel,
  numberLabelStrong,
  numberImage,
  requestTitle,
  requestText,
  requestItems,
  note,
  image,
  imageAlt = '',
  imagePosition = 'center',
  tones,
}) {
  const box = tones ? 'border-transparent' : 'border-white-10 bg-white-10'
  const bg = (i) => (tones ? { backgroundColor: tones[i] } : undefined)

  return (
    <section className="px-6 md:px-12 max-w-container mx-auto py-16">
      <p className="text-label font-medium uppercase tracking-widest text-orbit-cyan mb-4">
        {eyebrow}
      </p>
      {title && <h2 className="text-h3 font-bold text-white mb-10">{title}</h2>}

      <div className="grid gap-4 lg:grid-cols-[2fr_3fr_2fr]">
        <figure
          className={`flex flex-col justify-between rounded-card border p-8 ${box}`}
          style={bg(0)}
        >
          <blockquote className="text-lead italic text-white">&ldquo;{quote}&rdquo;</blockquote>
          {quoteNote && (
            <figcaption className="text-small text-white-50 mt-8">{quoteNote}</figcaption>
          )}
        </figure>

        <div className="grid gap-4">
          <div
            className={`rounded-card p-8 ${tones ? '' : 'bg-white-10'}`}
            style={bg(1)}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-h2 font-bold text-white-60 leading-none mb-2">{number}</p>
                <p className="text-small text-white-50">
                  {numberLabel}
                  {numberLabelStrong && <> <strong className="font-bold">{numberLabelStrong}</strong></>}
                </p>
              </div>
              {numberImage && (
                <img src={numberImage} alt="" className="h-20 w-20 shrink-0 object-contain" loading="lazy" />
              )}
            </div>
          </div>
          <div
            className={`rounded-card border p-8 ${box}`}
            style={bg(2)}
          >
            <p className="text-label font-semibold uppercase text-solar-orange mb-2">
              {requestTitle}
            </p>
            {requestText && <p className="text-body text-white-60">{requestText}</p>}
            {requestItems && (
              <ul className="list-disc space-y-1 pl-5 text-small text-white-60">
                {requestItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Foto, à esquerda no desktop. A altura acompanha as outras colunas */}
        {image && (
          <div className="relative min-h-80 overflow-hidden rounded-card lg:order-first">
            <img
              src={image}
              alt={imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: imagePosition }}
              loading="lazy"
            />
          </div>
        )}
      </div>

      {note && <p className="text-small text-white-50 mt-6">{note}</p>}
    </section>
  )
}

export default CaseUso
