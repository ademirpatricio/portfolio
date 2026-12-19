// personas: [{ name, quote, text }]
// Cartões simples, com iniciais no lugar da foto (as personas são fictícias).

function CasePersonas({ title, note, personas = [] }) {
  return (
    <div>
      {title && <h3 className="text-h4 font-bold text-white mb-2">{title}</h3>}
      {note && <p className="text-small text-white-50 mb-8">{note}</p>}

      <div className="grid gap-6 md:grid-cols-2">
        {personas.map((persona) => (
          <div
            key={persona.name}
            className="border border-white-10 rounded-card bg-white-10 p-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <span
                aria-hidden="true"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white-25 text-h4 font-bold text-white"
              >
                {persona.name.charAt(0)}
              </span>
              <div>
                <h4 className="text-h4 font-bold text-white">{persona.name}</h4>
                <p className="text-small italic text-white-60">&ldquo;{persona.quote}&rdquo;</p>
              </div>
            </div>
            <p className="text-body text-white-60">{persona.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CasePersonas
