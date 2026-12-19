// chips: string[]

function CaseChips({ eyebrow, title, children, chips = [] }) {
  return (
    <section className="px-6 md:px-12 max-w-container mx-auto py-16">
      <div className="max-w-3xl">
        <p className="text-label font-medium uppercase tracking-widest text-orbit-cyan mb-4">
          {eyebrow}
        </p>
        {title && <h2 className="text-h3 font-bold text-white mb-6">{title}</h2>}
        <div className="text-body text-white-60 space-y-4 mb-8">{children}</div>
      </div>

      <ul className="flex flex-wrap gap-3">
        {chips.map((chip) => (
          <li
            key={chip}
            className="rounded-btn border border-white-25 px-5 py-2 text-small text-white-80"
          >
            {chip}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CaseChips
