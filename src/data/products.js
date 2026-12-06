import granaImg          from '../assets/projects/grana/thumbnail.jpg'
import propostarapidaImg from '../assets/projects/proposta-rapida/thumbnail.jpg'

// Textos (tag, título, descrição, botão) ficam em src/locales/<idioma>/products.json, pelo "id".
// Leia os produtos pelo hook useProducts().
//
// external: true → abre em outra aba (produto no ar)
// external: false → rota interna do site (ex.: case do produto)
// badge: true → mostra o selo (ex.: Beta), com o texto em products.json

export const products = [
  {
    image: granaImg,
    id: 'grana',
    link: 'https://grana.malabares.com.br/',
    external: true,
    badge: true,
  },
  {
    image: propostarapidaImg,
    id: 'proposta-rapida',
    link: '/projetos/proposta-rapida',
    external: false,
    badge: false,
  },
]
