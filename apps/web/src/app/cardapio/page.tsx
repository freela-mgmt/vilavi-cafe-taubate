import c from '../../../content/site.json'
import menu from '../../../content/menu.json'
import Carta from './Carta'

export const metadata={
  title:'Cardápio | '+c.name,
  description:'Cafés, salgados, doces e bebidas do ViLaVi em Taubaté. '+menu.notice,
  alternates:{canonical:'https://freela-mgmt.github.io/'+c.slug+'/cardapio/'}
}

export default function Cardapio(){
 return <main className="mx-auto max-w-7xl px-3 pb-14 text-center sm:px-8">
  <header className="mb-7 flex items-center justify-between border-b border-ink/30 py-3">
   <a className="textlink" href={'/'+c.slug+'/#cardapio-digital'}>← Voltar ao site</a>
   <span className="font-display text-lg sm:text-2xl">{c.name}</span>
  </header>
  <h1 className="font-display text-5xl md:text-7xl">Cardápio</h1>
  <p className="mx-auto mt-4 max-w-md text-sm">{menu.notice}</p>
  <section id="catalogo" aria-label="Catálogo da casa"><Carta/></section>
  <a className="pill mt-10 bg-ink text-paper" href={'https://wa.me/'+c.number+'?text='+encodeURIComponent('Oi, ViLaVi! Posso consultar o cardápio e os preços de hoje?')}>Consultar a casa no WhatsApp</a>
 </main>
}
