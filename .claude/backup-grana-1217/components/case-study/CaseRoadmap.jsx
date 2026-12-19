// steps: [{ when, text }]

function CaseRoadmap({ eyebrow, title, intro, steps = [] }) {
  return (
    <section className="px-6 md:px-12 max-w-container mx-auto py-16">
      <p className="text-label font-medium uppercase tracking-widest text-orbit-cyan mb-4">
        {eyebrow}
      </p>
      {title && <h2 className="text-h3 font-bold text-white mb-6">{title}</h2>}
      {intro && <p className="text-body text-white-60 max-w-3xl mb-10">{intro}</p>}

      <ol className="grid gap-4 md:grid-cols-4">
        {steps.map((step, i) => (
          <li key={i} className="rounded-card border border-white-10 bg-white-10 p-6">
            <p className="text-label font-semibold uppercase text-white-50 mb-3">{step.when}</p>
            <p className="text-body text-white">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default CaseRoadmap
