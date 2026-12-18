'use client'
import {useState} from 'react'
import c from '../../../content/site.json'
import menu from '../../../content/menu.json'

const {items}=menu
const categories=['Todos',...new Set(items.map(i=>i.cat))]
const brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'})

export default function Carta(){
 const [active,select]=useState('Todos')
 const visible=items.filter(i=>active==='Todos'||i.cat===active)
 return <>
  <div role="group" aria-label="Categorias" className="my-6 flex flex-wrap justify-center gap-2">
   {categories.map(cat=><button key={cat} aria-pressed={cat===active} onClick={()=>select(cat)}
    className={'filter motion-safe:transition-colors motion-safe:duration-150 '+(cat===active?'bg-ink text-paper':'hover:bg-white/60')}>{cat}</button>)}
  </div>
  <div aria-live="polite" className="grid grid-cols-2 gap-px border border-ink/20 bg-[#d6b891] md:grid-cols-4">
   {visible.map((i,index)=><article key={i.name} className={'flex flex-col items-center px-2 py-5 sm:px-5 sm:py-7 '+((index+Math.floor(index/4))%2?'bg-[#fffaf0]':'bg-[#f9e9c9]')}>
    <p className="text-xs uppercase tracking-widest">{i.cat}</p>
    <h2 className="mt-1 flex min-h-[2.4em] items-center text-xl leading-tight lg:text-3xl">{i.name}</h2>
    <img src={'/'+c.slug+'/media/'+i.photo+'.webp'} alt="" className="my-4 aspect-square w-11/12 max-w-48 rounded-t-full object-cover"/>
    <p className="mb-4 max-w-56 text-sm">{i.demo?'Sugestão ilustrativa. ':''}{i.description}</p>
    <p className="mt-auto font-display text-lg">{i.price?brl.format(i.price):'Consulte a casa'}</p>
    {i.price&&<small>Preço ilustrativo</small>}
   </article>)}
  </div>
 </>
}
