import { useTranslation } from 'react-i18next'

import CaseHero          from '../../components/case-study/CaseHero'
import CaseContexto      from '../../components/case-study/CaseContexto'
import CasePersonas      from '../../components/case-study/CasePersonas'
import CaseCards         from '../../components/case-study/CaseCards'
import CaseChips         from '../../components/case-study/CaseChips'
import CaseDecisaoImagem from '../../components/case-study/CaseDecisaoImagem'
import CaseUso           from '../../components/case-study/CaseUso'
import CaseRoadmap       from '../../components/case-study/CaseRoadmap'
import CaseLinks         from '../../components/case-study/CaseLinks'
import CaseCta           from '../../components/case-study/CaseCta'
import Cta               from '../../components/layout/Cta'

// Imagem provisória em todos os espaços. Trocar pelas telas reais.
import placeholder from '../../assets/projects/grana/thumbnail.jpg'

const project = {
  stack: 'Figma, React, TypeScript e Supabase',
  liveUrl: 'https://grana.malabares.com.br/',
}

// Links da seção "Veja por dentro". Use '#' enquanto o link não existir.
const insideLinks = [
  '#',                                          // Figma
  '#',                                          // GitHub
  'https://www.instagram.com/grana.malabares/', // Instagram
  '#',                                          // Behance
]

export default function Grana() {
  const { t } = useTranslation('case-grana')
  const list = (key) => t(key, { returnObjects: true })

  const decisions = list('decisions.items').map((item) => ({ ...item, image: placeholder }))
  const inside = list('inside.items').map((item, i) => ({ ...item, href: insideLinks[i] }))

  return (
    <>
    {/* Tema claro: fundo quase branco e texto escuro (regras em src/index.css, classe theme-light) */}
    <main className="theme-light min-h-screen bg-[#f7f6f2] text-white">

      {/* Hero: título, resumo, imagem de capa e ficha */}
      <CaseHero
        image={placeholder}
        imageAlt={t('hero.imageAlt')}
        className="h-[600px]"
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        role={t('meta.role')}
        type={t('meta.type')}
        stack={project.stack}
        year={t('meta.year')}
        link={project.liveUrl}
        tags={list('meta.tags')}
      />

      {/* 01 · A dor */}
      <CaseContexto eyebrow={t('pain.eyebrow')} title={t('pain.title')}>
        <p>{t('pain.p1')}</p>
        <blockquote className="mt-8 rounded-card border border-white-10 bg-white-10 p-8">
          <p className="text-lead italic text-white">&ldquo;{t('pain.quote')}&rdquo;</p>
          <footer className="mt-4 text-small text-white-50">{t('pain.quoteAuthor')}</footer>
        </blockquote>
      </CaseContexto>

      {/* 02 · Para quem */}
      <CaseContexto eyebrow={t('audience.eyebrow')} title={t('audience.title')}>
        <p>{t('audience.p1')}</p>
        <p>{t('audience.p2')}</p>
      </CaseContexto>
      <section className="px-6 md:px-12 max-w-container mx-auto pb-16">
        <CasePersonas
          title={t('audience.personasTitle')}
          note={t('audience.personasNote')}
          personas={list('audience.personas')}
        />
      </section>

      {/* 03 · O que ouvi (conteúdo provisório) */}
      <CaseCards
        eyebrow={t('heard.eyebrow')}
        title={t('heard.title')}
        intro={t('heard.intro')}
        items={list('heard.items')}
        dashed
      />

      {/* 04 · A oportunidade */}
      <CaseCards
        eyebrow={t('opportunity.eyebrow')}
        title={t('opportunity.title')}
        intro={t('opportunity.intro')}
        items={list('opportunity.items')}
      />

      {/* 05 · O que ficou de fora */}
      <CaseChips
        eyebrow={t('outside.eyebrow')}
        title={t('outside.title')}
        chips={list('outside.chips')}
      >
        <p>{t('outside.p1')}</p>
        <p>{t('outside.p2')}</p>
      </CaseChips>

      {/* 06 · Três decisões */}
      <CaseDecisaoImagem
        eyebrow={t('decisions.eyebrow')}
        title={t('decisions.title')}
        items={decisions}
      />

      {/* 07 · O que aconteceu quando as pessoas usaram */}
      <CaseUso
        eyebrow={t('usage.eyebrow')}
        title={t('usage.title')}
        quote={t('usage.quote')}
        quoteNote={t('usage.quoteNote')}
        number={t('usage.number')}
        numberLabel={t('usage.numberLabel')}
        requestTitle={t('usage.requestTitle')}
        requestText={t('usage.requestText')}
        note={t('usage.note')}
      />

      {/* 08 · O que vem agora */}
      <CaseRoadmap
        eyebrow={t('next.eyebrow')}
        title={t('next.title')}
        intro={t('next.intro')}
        steps={list('next.steps')}
      />

      {/* 09 · Veja por dentro */}
      <CaseLinks
        eyebrow={t('inside.eyebrow')}
        title={t('inside.title')}
        items={inside}
      />

      {/* Chamada final: abrir o produto */}
      <CaseCta
        eyebrow={t('cta.eyebrow')}
        title={t('cta.title')}
        description={t('cta.description')}
        label={t('cta.label')}
        href={project.liveUrl}
        className="border border-white-10 bg-white-10"
      />

    </main>

    {/* A chamada final do site mantém o fundo escuro */}
    <Cta />
    </>
  )
}
