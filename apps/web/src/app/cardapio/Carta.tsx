'use client'
import {useRef,useState} from 'react'
import c from '../../../content/site.json'
import menu from '../../../content/menu.json'

const brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'})
const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const image=(id:string)=>'/'+c.slug+'/media/catalogo/'+id+'.webp'
type Product=typeof menu.items[number]

export default function Carta({compact=false}:{compact?:boolean}){
 const [active,select]=useState('')
 const [query,search]=useState('')
 const [page,go]=useState(0)
 const [product,choose]=useState<Product|null>(null)
 const dialog=useRef<HTMLDialogElement>(null)
 const results=menu.items.filter(i=>(!active||i.cat===active)&&normalize(i.name+' '+i.description+' '+i.cat).includes(normalize(query.trim())))
 const pages=Math.ceil(results.length/4)
 const visible=compact?results.slice(page*4,page*4+4):results
 const open=(item:Product)=>{choose(item);dialog.current?.showModal();dialog.current?.scrollTo(0,0)}
 return <>
  <div className="mx-auto mt-6 grid max-w-3xl gap-2 text-left sm:grid-cols-2">
   <input type="search" className="min-h-12 min-w-0 rounded-full border border-ink/40 bg-white/50 px-5" placeholder="Buscar no catálogo" aria-label="Buscar no catálogo" value={query} onChange={e=>{search(e.target.value);go(0)}}/>
   <select className="min-h-12 min-w-0 rounded-full border border-ink/40 bg-white/50 px-5" aria-label="Categoria" value={active} onChange={e=>{select(e.target.value);go(0)}}>
    <option value="">Todas as categorias</option>
    {menu.categories.map(cat=><option key={cat}>{cat}</option>)}
   </select>
  </div>
  <div className="my-4 flex min-h-11 flex-wrap items-center justify-center gap-3 text-sm">
   <span aria-live="polite">{results.length===1?'1 produto':results.length+' produtos'}{compact&&pages>1?' · Página '+(page+1)+' de '+pages:''}</span>
   {(active||query)&&<button className="textlink underline" onClick={()=>{search('');select('');go(0)}}>Limpar filtros</button>}
   {compact&&pages>1&&<div className="flex gap-2">
    <button className="round" aria-label="Página anterior" onClick={()=>go((page+pages-1)%pages)}>←</button>
    <button className="round" aria-label="Próxima página" onClick={()=>go((page+1)%pages)}>→</button>
   </div>}
  </div>
  {!results.length&&<p>Nenhum produto encontrado. Experimente outro nome ou categoria.</p>}
  <div className="grid grid-cols-2 gap-px md:grid-cols-4">
   {menu.items.map(i=>{
    const index=visible.indexOf(i)
    return <article data-wa-product-id={i.id} key={i.id} className={index<0?'hidden':((index+Math.floor(index/4))%2?'bg-[#fffaf0]':'bg-[#f9e9c9]')+' ring-1 ring-[#d6b891]'}>
     <button className="group flex h-full w-full flex-col items-center px-2 py-5 sm:px-5 sm:py-7 focus-visible:-outline-offset-4" onClick={()=>open(i)}>
      <span className="text-xs">{i.cat}</span>
      <span className="my-2 flex min-h-[2.6em] items-center font-display text-lg leading-tight tracking-tight lg:text-2xl">{i.name}</span>
      <span className="mt-auto block aspect-square w-11/12 max-w-56 overflow-hidden rounded-t-full">
       <img src={image(i.id)} loading="lazy" alt="" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"/>
      </span>
      <span className="mt-4 font-display text-xl">{brl.format(i.price)}</span>
      <span className="mt-1 text-sm underline underline-offset-4">Ver detalhes</span>
     </button>
    </article>
   })}
  </div>
  {compact&&<p className="mx-auto mt-6 max-w-lg text-sm">{menu.notice}</p>}
  <dialog ref={dialog} aria-label={product?.name||'Produto'} className="m-auto max-h-[90dvh] w-[92vw] max-w-lg rounded-2xl bg-paper text-left text-ink backdrop:bg-black/70">
   <div className="sticky top-0 flex items-center justify-between gap-3 bg-paper px-5 py-2 text-sm">
    <span>{product?.cat}</span><button className="filter" onClick={()=>dialog.current?.close()}>Fechar ×</button>
   </div>
   {product&&<div className="px-5 pb-6">
    <img className="mx-auto max-h-[38dvh] rounded-xl object-contain" src={image(product.id)} alt={product.name}/>
    <h3 className="mt-5">{product.name}</h3>
    <p className="my-3 font-display text-2xl">{brl.format(product.price)}</p>
    {product.description&&<p className="mb-4 whitespace-pre-line">{product.description}</p>}
    <p className="mb-5 text-sm">Se você tem alguma restrição alimentar, confirme os ingredientes com a equipe.</p>
    <a className="pill bg-ink text-paper" href={'https://wa.me/'+c.number+'?text='+encodeURIComponent('Oi, ViLaVi! Gostaria de consultar o valor e a disponibilidade de '+product.name+'.')}>Consultar pelo WhatsApp ↗</a>
   </div>}
  </dialog>
 </>
}
