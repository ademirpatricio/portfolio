import { LuUserRound, LuCalendarCheck, LuPackage, LuTag, LuExternalLink } from "react-icons/lu";

import { useTranslation } from 'react-i18next'

import Tags from '../ui/Tags'

function CaseHero ({
    image,
    imageAlt,
    className,
    title,
    subtitle,
    role,
    type,
    stack,
    year,
    link,
    tags,
    centered = false,
}){
    const { t } = useTranslation('cases')

    return (
        <>
        {/* ── Imagem hero ─────────────────────────────────────── */}
        
        <section className="pt-36">
            <div className={`${centered ? 'px-6 md:px-12' : 'px-12'} max-w-container mx-auto`}>
                {centered ? (
                    <div className="text-center">
                        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6">
                            {tags.map((tag) => (
                                <li key={tag} className="text-label font-medium uppercase tracking-widest text-orbit-cyan">{tag}</li>
                            ))}
                        </ul>
                        <h1 className="text-h3 md:text-h2 font-bold text-white mb-6 max-w-4xl mx-auto">{title}</h1>
                        <p className="text-body text-white-60 max-w-4xl mx-auto mb-12">{subtitle}</p>
                    </div>
                ) : (
                    <>
                        <Tags tags={tags} />
                        <h2 className="text-h2 font-bold text-white mb-4 max-w-3xl">{title}</h2>
                        <p className="text-body text-white-60 max-w-2xl mb-12">{subtitle}</p>
                    </>
                )}

                <img
                src={image}
                alt={imageAlt}
                className={`w-full rounded-card object-cover ${className}`}
                loading="eager"
                />

            </div>
        </section>

        <section className={`pt-12 ${centered ? 'px-6 md:px-12' : 'px-12'} max-w-container mx-auto`}>

            {/* Meta grid */}
            <div className="grid grid-cols-2 gap-6 border-b border-white-10 pb-8 md:grid-cols-[repeat(5,max-content)] md:justify-between">
                <div>
                    <span className="text-label font-medium uppercase
                    text-white-25 flex gap-2"><LuUserRound /> {t('meta.role')}</span>
                    <p className="text-small text-white-60">{role}</p>
                </div>
                <div>
                    <span className="text-label font-medium uppercase
                    text-white-25 flex gap-2"><LuTag /> {t('meta.category')}</span>
                    <p className="text-small text-white-60">{type}</p>
                </div>
                <div>
                    <span className="text-label font-medium uppercase
                    text-white-25 flex gap-2"><LuPackage /> {t('meta.stack')}</span>
                    <p className="text-small text-white-60">{stack}</p>
                </div>

                <div>
                    <span className="text-label font-medium uppercase
                    text-white-25 flex gap-2"><LuCalendarCheck /> {t('meta.year')}</span>
                    <p className="text-small text-white-60">{year}</p>
                </div>

                <div>
                    <span className="text-label font-medium uppercase
                    text-white-25 flex gap-2"><LuExternalLink /> {t('meta.project')}</span>
                    <a href={link} target="_blank" rel="noreferrer">
                        <p className="text-small text-solar-gold hover:text-solar-orange whitespace-nowrap">{link}</p>
                    </a>
                </div>

            </div>

        </section>

      </>
    )
}
export default CaseHero
