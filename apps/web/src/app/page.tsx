'use client'
import {useState,useRef,useEffect} from 'react'
import c from '../../content/site.json'
import scene from '../../content/scene.json'
const id=0 as number
const src=(n:number)=>'/'+c.slug+'/media/'+n+'.webp'
const whats=(m:string)=>'https://wa.me/'+c.number+'?text='+encodeURIComponent('Olá, '+c.name+'! '+m)
const url=whats('Gostaria de consultar uma reserva.')
const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.name+', '+c.address)
const dark=[2,4,5,7,8].includes(id)
const scroll=c.mode==='C'
const label="text-[11px] font-bold uppercase tracking-[.17em]"
const button='inline-flex items-center justify-center gap-5 rounded-full bg-accent px-6 py-4 text-sm text-on font-bold transition-transform duration-200 hover:-translate-y-1 active:scale-95'
function Arrow(){return <span aria-hidden="true" className="font-sans text-xl leading-none">↗</span>}
export default function Home(){
 const [frame,pick]=useState(0)
 const root=useRef<HTMLElement>(null)
 useEffect(()=>{
 const node=root.current!, reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let raf=0
 function draw(){
 raf=0
 const p=reduced.matches||(navigator as Navigator&{connection?:{saveData:boolean}}).connection?.saveData?0:Math.min(1,Math.max(0,-node.getBoundingClientRect().top/(innerHeight*.85)))
 node.style.setProperty('--p',String(p))
 node.style.setProperty('--zoom',String(1+p*(scene.scale-1)))
 node.style.setProperty('--mid',String(Math.max(0,Math.min(1,p*scene.duration-scene.second))))
 node.style.setProperty('--end',String(Math.max(0,Math.min(1,p*scene.duration-scene.third))))
 }
 const update=()=>{if(!raf)raf=requestAnimationFrame(draw)}
 if(scroll){draw();addEventListener('scroll',update,{passive:true});addEventListener('resize',update);reduced.addEventListener('change',update)}
 return ()=>{cancelAnimationFrame(raf);removeEventListener('scroll',update);removeEventListener('resize',update);reduced.removeEventListener('change',update)}
 },[])
 const gallery=<div className="inline-flex items-center gap-4" aria-label="Galeria">
 {c.items.map(([title],j)=><button key={title} className={label+' h-11 w-11 rounded-full border border-current transition-colors '+(frame===j?'bg-accent text-on border-transparent':'')} aria-label={'Foto '+(j+1)} aria-pressed={frame===j} onClick={()=>pick(j)}>0{j+1}</button>)}</div>
 const picture=(j:number,style:string)=><img key={j} className={'absolute inset-0 size-full object-cover '+style} src={src(j)} alt="" fetchPriority={j===0?'high':'auto'}/>
 const stack=<div className="absolute inset-0 overflow-hidden">{[0,1,2].map(j=>picture(j,scroll?['scale-[var(--zoom)]','opacity-[var(--mid)]','opacity-[var(--end)]'][j]:'arrival transition-opacity duration-200 '+(frame===j?'opacity-100':'opacity-0')))}</div>
 const header=<header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 px-[5vw] py-5 md:py-7">
 <a href="#inicio" className="font-display text-lg leading-none tracking-tight md:text-[26px]">{c.brand}<span className="mt-1 block font-body text-[9px] uppercase tracking-[.18em] md:text-[10px]">{c.sub}</span></a>
 <nav className="hidden gap-9 text-sm font-bold md:flex"><a href="#opcoes">{['Café e eventos','A padaria','Serviços','Os doces','Atendimento','Lavagem','A loja','Limpeza','Atendimento'][id]}</a><a href="#visita">Como chegar</a></nav>
 <a href={url} className="flex items-center gap-3 rounded-full border border-current px-4 py-3 text-sm font-bold hover:underline">WhatsApp <Arrow/></a></header>
 const copy=<div className="relative z-10 flex flex-col items-[inherit]">
 <p className={label}>{c.sub} &nbsp; / &nbsp; Taubaté, SP</p>
 <h1 className="headline mt-5 font-display leading-[.98] tracking-[-.045em]">{c.title.split('|').map(x=><span key={x} className="block">{x}</span>)}</h1>
 <p className="mt-5 max-w-[25em] text-base leading-relaxed md:text-lg">{c.desc}</p>
 <div className="mt-7"><a className={button} href={url}>{c.cta} <Arrow/></a></div></div>
 return <main id="inicio">
 <section ref={root} className={(dark?'bg-ink text-white ':'bg-paper text-ink ')+(scroll?'relative md:h-[160svh] motion-reduce:md:h-auto':'relative')}>
 <div className="sticky top-0 isolate flex min-h-[max(680px,100svh)] flex-col overflow-hidden">
 {header}
 <div className="relative flex flex-1 flex-col items-center justify-center px-6 pb-[32svh] pt-32 text-center md:pb-24">
<div className="absolute bottom-[6%] left-[5%] h-[22svh] w-[37%] -rotate-6 overflow-hidden rounded-t-full md:bottom-[22%] md:h-[53svh] md:w-[21%]">{stack}</div>
<div className="absolute bottom-[4%] right-[6%] h-[23svh] w-[42%] rotate-6 overflow-hidden border-[6px] border-white shadow-xl md:bottom-[15%] md:h-[36svh] md:w-[20%]">{picture(1,'scale-[var(--zoom)]')}</div>
<div className="absolute right-[10%] top-[15%] hidden h-[18svh] w-[13%] -rotate-6 overflow-hidden md:block">{picture(2,'scale-[var(--zoom)]')}</div>
<div className="flex flex-col items-center md:max-w-[46vw]">{copy}</div></div>
 </div></section>
 <section id="opcoes" className="mx-auto max-w-[1680px] px-[6vw] py-20 md:py-32">
 <div className="flex flex-wrap items-center justify-between gap-6"><h2 className="max-w-[18em] font-display text-[clamp(2.1rem,5vw,5.5rem)] leading-[1.04] tracking-[-.04em]">{c.section}</h2>
 <a href="https://www.instagram.com/vilavicafebistro/reels/" className="underline underline-offset-4">Reels da ViLaVi ↗</a> </div>
 <div className="mt-12 grid gap-x-[3vw] gap-y-12 md:grid-cols-3">{c.items.map(([name,desc],j)=><article key={name} className="group flex flex-col"><div className="overflow-hidden aspect-[4/5] rounded-t-full"><img src={src([2,1,0][j])} loading="lazy" alt="" className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"/></div>
 <h3 className="mb-3 mt-6 font-display text-2xl tracking-tight md:text-3xl">{name}</h3><p className="mb-4 max-w-[34em] leading-relaxed">{desc}</p><a href={whats('Tenho uma dúvida sobre '+name.toLowerCase()+'. Pode me ajudar?')} className="mt-auto flex w-fit items-center gap-3 py-3 text-sm font-bold underline underline-offset-4">Perguntar pelo WhatsApp <Arrow/></a></article>)}</div>
 </section>
 <footer id="visita" className="bg-ink px-[6vw] pb-7 pt-16 text-paper md:pt-24">
 <div className="grid items-end gap-10 md:grid-cols-2">
 <div><p className={label}>Taubaté &nbsp; / &nbsp; São Paulo</p><h2 className="mb-5 mt-6 font-display text-[clamp(2rem,4vw,5rem)] leading-tight tracking-tight">{c.brand}</h2><p className="max-w-sm text-lg">{c.address}</p><a className="mt-4 inline-flex items-center gap-3 py-3 underline underline-offset-4" href={maps}>Abrir no Google Maps <Arrow/></a></div>
 <div className="md:justify-self-end"><p className="mb-2 text-sm">Consulte os horários pelo WhatsApp</p><a className="mb-5 block font-display text-2xl md:text-3xl" href={'tel:+'+c.number}>(12) {c.number.slice(4,9)}-{c.number.slice(9)}</a><a className={button} href={url}>Chamar no WhatsApp <Arrow/></a></div>
 </div><div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-current pt-6 text-xs"><p>Prévia independente · Fotos ilustrativas · Confirme as opções com o estabelecimento.</p><a href="#inicio">Voltar ao topo ↑</a></div></footer>
 </main>
}
