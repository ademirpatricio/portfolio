// items: [{ title, text, icon?, image?, mascot?, number?, highlight? }]
// image: ilustração (PNG com fundo transparente) no lugar do ícone
// mascot: ilustração (PNG/WebP transparente) encostada na base do cartão, alinhada entre os cartões
// highlight: true pinta o cartão de azul cheio
// dashed: true deixa a borda pontilhada (conteúdo ainda por preencher)
// tones: lista de cores de fundo, uma por cartão. Tira a borda (ex.: do mais claro ao mais escuro)

function CaseCards({ eyebrow, title, intro, items = [], dashed = false, centered = false, wide = false, tones }) {
  return (
    <section className="px-6 md:px-12 max-w-container mx-auto py-16">
      <div className={centered ? 'max-w-5xl mx-auto' : ''}>
      <div className={centered ? 'text-center' : ''}>
      <p className="text-label font-medium uppercase tracking-widest text-orbit-cyan mb-4">
        {eyebrow}
      </p>
      {title && <h2 className="text-h3 font-bold text-white mb-6">{title}</h2>}
      {intro && <p className={`text-body text-white-60 ${wide ? '' : 'max-w-3xl'} mb-10 ${centered ? 'mx-auto' : ''}`}>{intro}</p>}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item, i) => (
          <div
            key={i}
            className={`rounded-card p-8 md:p-12 border ${item.mascot ? 'flex flex-col overflow-hidden' : ''} ${
              item.highlight
                ? 'bg-cosmic-blue border-cosmic-blue'
                : tones
                  ? 'border-transparent'
                  : `bg-white-10 ${dashed ? 'border-dashed border-white-25' : 'border-white-10'}`
            }`}
            style={tones && !item.highlight ? { backgroundColor: tones[i % tones.length] } : undefined}
          >
            {item.number && (
              <p aria-hidden="true" className={`mb-4 text-h2 font-bold ${item.highlight ? 'text-[#fff]' : 'text-cosmic-blue'}`}>{item.number}</p>
            )}
            {item.icon && !item.image && <item.icon aria-hidden="true" className="mb-4 h-8 w-8 text-cosmic-blue" />}
            {item.image && (
              <img src={item.image} alt="" className="mb-4 h-16 w-16 object-contain" loading="lazy" />
            )}
            <h3 className={`text-h4 font-bold mb-3 ${item.highlight ? 'text-[#fff]' : 'text-white'}`}>{item.title}</h3>
            <p className={`text-body ${item.highlight ? 'text-[#fff]' : 'text-white-60'}`}>{item.text}</p>
            {item.mascot && (
              <div className="mt-auto -mb-8 pt-8 md:-mb-12">
                <img src={item.mascot} alt="" className="mx-auto block w-[85%] max-w-sm" loading="lazy" />
              </div>
            )}
          </div>
        ))}
      </div>
      </div>
    </section>
  )
}

export default CaseCards
