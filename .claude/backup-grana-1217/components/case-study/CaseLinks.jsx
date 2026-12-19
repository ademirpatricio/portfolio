// items: [{ title, text, href }]
// href vazio ou "#" deixa o cartão sem clique (link ainda não existe).

function CaseLinks({ eyebrow, title, items = [] }) {
  return (
    <section className="px-6 md:px-12 max-w-container mx-auto py-16">
      <p className="text-label font-medium uppercase tracking-widest text-orbit-cyan mb-4">
        {eyebrow}
      </p>
      {title && <h2 className="text-h3 font-bold text-white mb-10">{title}</h2>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const ready = item.href && item.href !== '#'
          const className =
            'flex h-full flex-col justify-between rounded-card border border-white-10 bg-white-10 p-6 transition'
          const content = (
            <>
              <div>
                <h3 className="text-h4 font-bold text-white mb-2">{item.title}</h3>
                <p className="text-small text-white-60">{item.text}</p>
              </div>
              <span className="mt-8 text-small font-medium uppercase text-orbit-cyan">
                {ready ? '⇢' : '···'}
              </span>
            </>
          )

          return ready ? (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${className} hover:border-white-25`}
            >
              {content}
            </a>
          ) : (
            <div key={item.title} className={`${className} opacity-60`}>
              {content}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default CaseLinks
