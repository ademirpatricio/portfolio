// Depoimento de quem usou, mais um número e o primeiro pedido real.

function CaseUso({
  eyebrow,
  title,
  quote,
  quoteNote,
  number,
  numberLabel,
  requestTitle,
  requestText,
  note,
}) {
  return (
    <section className="px-6 md:px-12 max-w-container mx-auto py-16">
      <p className="text-label font-medium uppercase tracking-widest text-orbit-cyan mb-4">
        {eyebrow}
      </p>
      {title && <h2 className="text-h3 font-bold text-white mb-10">{title}</h2>}

      <div className="grid gap-4 md:grid-cols-[3fr_2fr]">
        <figure className="flex flex-col justify-between rounded-card border border-white-10 bg-white-10 p-8">
          <blockquote className="text-lead italic text-white">&ldquo;{quote}&rdquo;</blockquote>
          {quoteNote && (
            <figcaption className="text-small text-white-50 mt-8">{quoteNote}</figcaption>
          )}
        </figure>

        <div className="grid gap-4">
          <div className="rounded-card border border-dashed border-white-25 p-8">
            <p className="text-h2 font-bold text-white-60 leading-none mb-2">{number}</p>
            <p className="text-small text-white-50">{numberLabel}</p>
          </div>
          <div className="rounded-card border border-white-10 bg-white-10 p-8">
            <p className="text-label font-semibold uppercase text-solar-orange mb-2">
              {requestTitle}
            </p>
            <p className="text-body text-white-60">{requestText}</p>
          </div>
        </div>
      </div>

      {note && <p className="text-small text-white-50 mt-6">{note}</p>}
    </section>
  )
}

export default CaseUso
