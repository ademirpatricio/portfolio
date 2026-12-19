// items: [{ title, text }]
// dashed: true deixa a borda pontilhada (conteúdo ainda por preencher)

function CaseCards({ eyebrow, title, intro, items = [], dashed = false }) {
  return (
    <section className="px-6 md:px-12 max-w-container mx-auto py-16">
      <p className="text-label font-medium uppercase tracking-widest text-orbit-cyan mb-4">
        {eyebrow}
      </p>
      {title && <h2 className="text-h3 font-bold text-white mb-6">{title}</h2>}
      {intro && <p className="text-body text-white-60 max-w-3xl mb-10">{intro}</p>}

      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item, i) => (
          <div
            key={i}
            className={`rounded-card bg-white-10 p-8 border ${
              dashed ? 'border-dashed border-white-25' : 'border-white-10'
            }`}
          >
            <h3 className="text-h4 font-bold text-white mb-3">{item.title}</h3>
            <p className="text-body text-white-60">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CaseCards
