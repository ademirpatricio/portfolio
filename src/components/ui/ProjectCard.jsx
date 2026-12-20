function ProjectCard({ image, title, tag, description }) {
  return (
    <div className="">
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full object-cover object-center transition-opacity duration-300 group-hover:opacity-90"
        />
      </div>

      <div className="px-8 md:px-8 pt-8 pb-6 md:py-10 bg-spacy-navy transition-colors duration-300 group-hover:bg-[color-mix(in_srgb,#0B0F38_92%,white)]">
        <p className="text-label font-medium uppercase text-orbit-cyan mb-4 md:mb-2">{tag}</p>
        <h4 className="text-h4 font-bold mb-4">{title}</h4>
        <p className="text-small text-stellar-white hidden md:block">
          {description}
        </p>
      </div>
    </div>
  )
}

export default ProjectCard