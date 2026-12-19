import { LuX } from 'react-icons/lu'

// chips: string[]

function CaseChips({ eyebrow, title, children, chips = [] }) {
  return (
    <section className="px-6 md:px-12 max-w-container mx-auto py-16 text-center">
      <div className="max-w-3xl mx-auto">
        <p className="text-label font-medium uppercase tracking-widest text-orbit-cyan mb-4">
          {eyebrow}
        </p>
        {title && <h2 className="text-h3 font-bold text-white mb-6">{title}</h2>}
        <div className="text-body text-white-60 space-y-4 mb-8">{children}</div>
      </div>

      <ul className="flex flex-wrap justify-center gap-3">
        {chips.map((chip) => (
          <li
            key={chip}
            className="flex items-center gap-2 rounded-btn border border-white-25 px-5 py-2 text-small text-white-80"
          >
            <LuX aria-hidden="true" className="shrink-0 text-cosmic-blue" />
            {chip}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CaseChips
