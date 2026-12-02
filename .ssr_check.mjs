import { createServer } from 'vite'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
globalThis.window = { location: { pathname: '/o-que-faco' }, addEventListener(){}, removeEventListener(){} }
const server = await createServer({ server:{middlewareMode:true}, appType:'custom', cacheDir:'/tmp/vite-ssr-cache', optimizeDeps:{noDiscovery:true}, logLevel:'error' })
const i18n = (await server.ssrLoadModule('/src/i18n/index.js')).default
delete globalThis.window
const { I18nextProvider } = await import('react-i18next')
const Page = (await server.ssrLoadModule('/src/pages/Services.jsx')).default
const html = renderToString(React.createElement(I18nextProvider,{i18n},React.createElement(MemoryRouter,null,React.createElement(Page))))
const m = html.match(/<section[^>]*>.{0,700}/s)[0]
console.log(m.replace(/></g,'>\n<').slice(0,900))
await server.close()
