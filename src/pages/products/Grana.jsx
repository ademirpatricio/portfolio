import { useTranslation } from 'react-i18next'
import { LuQuote } from 'react-icons/lu'

import CaseHero          from '../../components/case-study/CaseHero'
import CaseContexto      from '../../components/case-study/CaseContexto'
import CasePersonas      from '../../components/case-study/CasePersonas'
import CaseCards         from '../../components/case-study/CaseCards'
import CaseChips         from '../../components/case-study/CaseChips'
import CaseDecisaoImagem from '../../components/case-study/CaseDecisaoImagem'
import CaseUso           from '../../components/case-study/CaseUso'
import CaseRoadmap       from '../../components/case-study/CaseRoadmap'
import CaseLinks         from '../../components/case-study/CaseLinks'
import Cta               from '../../components/layout/Cta'

import mockupsGrana from '../../assets/projects/grana/mockups-grana.jpg'
import bastidoresTablet from '../../assets/projects/grana/bastidores-tablet.webp'
import heroGrana from '../../assets/projects/grana/hero-grana.jpg'
import mascoteCofre from '../../assets/projects/grana/mascote-cofre.jpg'
import mascoteCofreMobile from '../../assets/projects/grana/mascote-cofre-mobile.jpg'
import marcaClara from '../../assets/projects/grana/marca-clara.jpg'
import marcaMarrom from '../../assets/projects/grana/marca-marrom.jpg'
import marcaLaranja from '../../assets/projects/grana/marca-laranja.jpg'
import dorRitmo from '../../assets/projects/grana/dor-ritmo.jpg'
import dorInformacao from '../../assets/projects/grana/dor-informacao.jpg'
import dorDinheiro from '../../assets/projects/grana/dor-dinheiro.jpg'
import personaAna from '../../assets/projects/grana/persona-ana-claudia.jpg'
import personaFernando from '../../assets/projects/grana/persona-fernando.jpg'
import decisaoTransacao from '../../assets/projects/grana/decisao-nova-transacao.jpg'
import decisaoRaioX from '../../assets/projects/grana/decisao-raio-x.jpg'
import decisaoConfig from '../../assets/projects/grana/decisao-configuracoes.jpg'
import iconeRapido from '../../assets/projects/grana/icone-rapido.png'
import iconeGrade from '../../assets/projects/grana/icone-grade.png'
import iconeConversa from '../../assets/projects/grana/icone-conversa.png'
import usoCasal from '../../assets/projects/grana/uso-casal.jpg'
import iconePessoas from '../../assets/projects/grana/icone-pessoas.png'
import marcaDagua from '../../assets/projects/grana/marca-dagua-porquinho.png'
import processoCofre from '../../assets/projects/grana/mascote-processo-cofre.webp'
import processoMeta from '../../assets/projects/grana/mascote-processo-meta.webp'
import processoJuros from '../../assets/projects/grana/mascote-processo-juros.webp'

const project = {
  stack: 'Figma, React, TypeScript e Supabase',
  liveUrl: 'https://grana.malabares.com.br/',
}

// Links da seção "Veja por dentro". Use '#' enquanto o link não existir.
// Ícones da seção "A oportunidade", na ordem dos cartões: anotar rápido, um lugar só, falar como gente.
const opportunityImages = [iconeRapido, iconeGrade, iconeConversa]

const insideLinks = [
  'https://www.figma.com/design/sSJZUFjRODKgxwtg10ABWG/Telas?node-id=66-235&t=uAe1vaqMO7oW5SpH-1', // Figma
  'https://github.com/ademirpatricio/gestor-financeiro', // GitHub
  'https://www.instagram.com/grana.malabares/', // Instagram
  'https://www.behance.net/gallery/260228619/Grana-app-para-controle-de-finacas-pessoais-sem-susto', // Behance
  project.liveUrl,                              // Grana
]

// Cartões de "A oportunidade": salmon 50, 100 e 200, do mais claro ao mais escuro
const opportunityTones = ['#faefea', '#f7e6df', '#eeccbd']

// Caixas de "O que aconteceu no uso": frase salmon-100, número salmon-50 e pedidos olive-100
const usageTones = ['#f7e6df', '#faefea', '#e6e9e1']

// Cartões de "Veja por dentro": só a seta é laranja (salmon 400).
// A borda e o fundo do hover têm a mesma cor (salmon 100). O cartão em destaque (Grana) usa
// essa cor como fundo e escurece um pouco no hover.
// Mascotes do Processo: Cofre, Meta e Juros, um por cartão
const processMascots = [processoCofre, processoMeta, processoJuros]
// Fundos claros do Processo, um por mascote: salmon 100, olive 100 (o verde das personas) e blue 100
const processTones = ['#f7e6df', '#e6e9e1', '#e6ebef']

const linkScale = Array.from({ length: 5 }, () => ({ fg: '#b45126', hover: '#f7e6df', featuredHover: '#f1d6ca' }))

const brandVariations = [marcaClara, marcaMarrom, marcaLaranja]

// Uma imagem para cada dor, na mesma ordem de heard.items
const painImages = [dorRitmo, dorInformacao, dorDinheiro]

// Retrato de cada persona, na mesma ordem de audience.personas
const personaImages = [personaAna, personaFernando]

// Uma imagem para cada decisão, na mesma ordem de decisions.items
const decisionImages = [decisaoTransacao, decisaoRaioX, decisaoConfig]

// Fundo de cada persona: a primeira segue a caixa padrão (salmon-100), a segunda usa olive-100
const personaBgs = [undefined, '#e6e9e1']

export default function Grana() {
  const { t } = useTranslation('case-grana')
  const list = (key) => t(key, { returnObjects: true })

  const decisions = list('decisions.items').map((item, i) => ({ ...item, image: decisionImages[i] }))
  const insideAll = list('inside.items').map((item, i) => ({ ...item, href: insideLinks[i] }))
  // O Grana vai para o topo, em destaque. Os outros quatro ficam 2 por linha.
  const inside = [{ ...insideAll[insideAll.length - 1], featured: true }, ...insideAll.slice(0, -1)]

  return (
    <>
    {/* Tema claro: fundo quase branco e texto escuro (regras em src/index.css, classe theme-light) */}
    <main className="theme-light theme-grana min-h-screen bg-[var(--page-bg)] text-white">

      {/* Hero: título, resumo, imagem de capa e ficha */}
      <CaseHero
        image={heroGrana}
        imageAlt={t('hero.imageAlt')}
        className="aspect-[1600/850]"
        centered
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
      <CaseContexto eyebrow={t('pain.eyebrow')} title={t('pain.title')} wide>
        <p>{t('pain.p1')}</p>
        {/* O que ouvi */}
        <blockquote className="relative !mt-12 rounded-card bg-[var(--box-bg)] px-8 py-12 md:px-16">
          <LuQuote aria-hidden="true" className="absolute -top-6 left-6 h-12 w-12 fill-current text-cosmic-blue" />
          <p className="text-h4 font-bold text-white">&ldquo;{t('pain.quote')}&rdquo;</p>
          <footer className="mt-4 text-small text-white-50">{t('pain.quoteAuthor')}</footer>
        </blockquote>
        <div className="!mt-12 grid gap-8 md:grid-cols-3 text-left">
          {list('heard.items').map((item, i) => (
            <div key={item.title}>
              <img src={painImages[i]} alt={item.imageAlt} className="w-full aspect-video rounded-card object-cover" loading="lazy" />
              <div className="px-6 pt-6">
                <h3 className="text-h4 font-bold text-white mb-3">{item.title}</h3>
                <p className="text-body text-white-60">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </CaseContexto>

      {/* 02 · Para quem */}
      <CaseContexto eyebrow={t('audience.eyebrow')} title={t('audience.title')} wide>
        <p>{t('audience.p1')}</p>
      </CaseContexto>
      <section className="px-6 md:px-12 max-w-container mx-auto pb-16">
        <CasePersonas
          watermark={marcaDagua}
          frustrationLabel={t('audience.frustrationLabel')}
          needsLabel={t('audience.needsLabel')}
          personas={list('audience.personas').map((persona, i) => ({ ...persona, image: personaImages[i], bg: personaBgs[i] }))}
        />
      </section>

      {/* Mockups das telas */}
      <section className="px-6 md:px-12 max-w-container mx-auto py-8">
        <img
          src={mockupsGrana}
          alt={t('audience.mockupsAlt')}
          className="w-full aspect-[3/2] rounded-card object-cover"
          loading="lazy"
        />
      </section>

      {/* 03 · A oportunidade */}
      <CaseCards
        eyebrow={t('opportunity.eyebrow')}
        title={t('opportunity.title')}
        wide
        intro={t('opportunity.intro')}
        items={list('opportunity.items').map((item, i) => ({ ...item, image: opportunityImages[i] }))}
        tones={opportunityTones}
      />

      {/* 04 · Três decisões */}
      <CaseDecisaoImagem
        eyebrow={t('decisions.eyebrow')}
        title={t('decisions.title')}
        items={decisions}
      />

      {/* 05 · O que ficou de fora */}
      <CaseChips
        eyebrow={t('outside.eyebrow')}
        title={t('outside.title')}
        chips={list('outside.chips')}
      >
        <p>{t('outside.p1')}</p>
      </CaseChips>

      {/* 06 · O que aconteceu no uso */}
      <CaseUso
        eyebrow={t('usage.eyebrow')}
        title={t('usage.title')}
        quote={t('usage.quote')}
        quoteNote={t('usage.quoteNote')}
        number={t('usage.number')}
        numberLabel={t('usage.numberLabel')}
        numberLabelStrong={t('usage.numberLabelStrong')}
        numberImage={iconePessoas}
        requestTitle={t('usage.requestTitle')}
        requestItems={list('usage.requestItems')}
        image={usoCasal}
        imageAlt={t('usage.imageAlt')}
        imagePosition="center 55%"
        tones={usageTones}
      />

      {/* Mascote */}
      <section className="px-6 md:px-12 max-w-container mx-auto py-16 text-center">
        <picture>
          <source media="(max-width: 767px)" srcSet={mascoteCofreMobile} />
          <img
            src={mascoteCofre}
            alt={t('mascot.imageAlt')}
            className="w-full h-auto rounded-card"
            loading="lazy"
          />
        </picture>
        {/* Variações da marca */}
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {brandVariations.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={list('mascot.variationAlts')[i]}
              className="w-full aspect-[12/7] rounded-card object-cover"
              loading="lazy"
            />
          ))}
        </div>
      </section>

      {/* 07 · O que vem agora */}
      <CaseRoadmap
        eyebrow={t('next.eyebrow')}
        title={t('next.title')}
        intro={t('next.intro')}
        steps={list('next.steps')}
      />

      {/* 08 · Processo */}
      <CaseCards
        eyebrow={t('process.eyebrow')}
        title={t('process.title')}
        items={list('process.items').map((item, i) => ({
          ...item,
          number: `0${i + 1}`,
          mascot: processMascots[i],
        }))}
        tones={processTones}
        centered
      />

      {/* 09 · Veja por dentro */}
      <CaseLinks
        eyebrow={t('inside.eyebrow')}
        title={t('inside.title')}
        items={inside}
        image={bastidoresTablet}
        imageAlt={t('inside.imageAlt')}
        compact
        narrow
        scale={linkScale}
      />

    </main>

    {/* A chamada final do site mantém o fundo escuro */}
    <Cta />
    </>
  )
}
