// personas: [{ name, profile, quote, frustration, needs: [], image?, imageAlt?, bg? }]
// bg troca a cor de fundo do cartão (cada persona pode ter a sua).
// Sem image, o cartão mostra a inicial do nome (as personas são fictícias).
// watermark: desenho em PNG transparente (traço preto) usado como marca d'água no canto inferior
//            direito do cartão, cortado pela borda. A cor é um marrom bem suave sobre o fundo.

function CasePersonas({ title, note, frustrationLabel, needsLabel, personas = [], watermark }) {
  const watermarkStyle = watermark
    ? {
        WebkitMaskImage: `url(${watermark})`,
        maskImage: `url(${watermark})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        backgroundColor: 'rgba(48, 43, 39, 0.1)',
      }
    : undefined

  return (
    <div>
      {title && <h3 className="text-h4 font-bold text-white mb-2">{title}</h3>}
      <div className="grid gap-6 md:grid-cols-2">
        {personas.map((persona) => (
          <div
            key={persona.name}
            className="relative isolate flex flex-col overflow-hidden rounded-card bg-[var(--box-bg,#f0f0fe)] p-8 md:p-12"
            style={persona.bg ? { backgroundColor: persona.bg } : undefined}
          >
            {watermark && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -right-10 -z-10 aspect-[631/484] w-[55%]"
                style={watermarkStyle}
              />
            )}
            <div className="flex items-center gap-4 mb-8">
              {persona.image ? (
                <img
                  src={persona.image}
                  alt={persona.imageAlt || ''}
                  className="h-24 w-24 shrink-0 rounded-full object-cover"
                  loading="lazy"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-cosmic-blue text-h4 font-bold text-[#fff]"
                >
                  {persona.name.charAt(0)}
                </span>
              )}
              <div>
                <h4 className="text-h4 font-bold text-white">{persona.name}</h4>
                <p className="text-small text-white-60">{persona.profile}</p>
              </div>
            </div>

            <p className="text-h4 text-white mb-10">&ldquo;{persona.quote}&rdquo;</p>

            <div className="space-y-6">
              <div>
                <p className="text-label font-medium uppercase tracking-widest text-white-50 mb-2">{frustrationLabel}</p>
                <p className="text-body text-white-60">{persona.frustration}</p>
              </div>
              <div>
                <p className="text-label font-medium uppercase tracking-widest text-white-50 mb-2">{needsLabel}</p>
                <ul className="list-disc pl-5 space-y-1 text-body text-white-60">
                  {persona.needs.map((need) => <li key={need}>{need}</li>)}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
      {note && <p className="text-small text-white-50 mt-4">{note}</p>}
    </div>
  )
}

export default CasePersonas
