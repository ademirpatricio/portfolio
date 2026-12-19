// steps: [{ when, text }]
// Linha do tempo: horizontal no desktop e vertical no celular. O primeiro passo (o atual) fica preenchido.

function CaseRoadmap({ eyebrow, title, intro, steps = [] }) {
  return (
    <section className="px-6 md:px-12 max-w-container mx-auto py-16">
      <div className="text-center">
        <p className="text-label font-medium uppercase tracking-widest text-orbit-cyan mb-4">
          {eyebrow}
        </p>
        {title && <h2 className="text-h3 font-bold text-white mb-6">{title}</h2>}
        {intro && <p className="text-body text-white-60 max-w-3xl mx-auto mb-12">{intro}</p>}
      </div>

      <ol className="flex flex-col md:flex-row">
        {steps.map((step, i) => {
          const last = i === steps.length - 1
          return (
            <li
              key={i}
              className="relative flex-1 pl-10 pb-8 last:pb-0 md:px-4 md:pt-10 md:pb-0 md:text-center"
            >
              {/* Trecho da linha até o próximo ponto */}
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute left-[7px] top-1 h-full w-0.5 bg-cosmic-blue/30 md:left-1/2 md:top-[7px] md:h-0.5 md:w-full"
                />
              )}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1 h-4 w-4 rounded-full border-2 border-cosmic-blue md:left-1/2 md:top-0 md:-translate-x-1/2 ${
                  i === 0 ? 'bg-cosmic-blue' : 'bg-[var(--page-bg,#f7f6f2)]'
                }`}
              />
              <p className="text-label font-semibold uppercase text-white-50 mb-2">{step.when}</p>
              <p className="text-body text-white">{step.text}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export default CaseRoadmap
