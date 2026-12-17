'use client'
import {useState,useRef,useEffect} from 'react'
import c from '../../content/site.json'
import {pose} from './scene'
const photo=(i:number)=>'/'+c.slug+'/media/'+i+'.webp'
const wa=(msg:string)=>'https://wa.me/'+c.number+'?text='+encodeURIComponent('Oi, pessoal do ViLaVi! '+msg)
const ig='https://www.instagram.com/vilavicafebistro/'
const links=[['A casa','origem'],['Menu','mesa'],['Bastidores','filmes'],['Programação','cultura'],['Como chegar','visita']]
const directions='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.name+' '+c.address)
function Arrow({turn=0}:{turn?:number}){
 return <svg aria-hidden="true" style={{transform:'rotate('+turn+'deg)'}} width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
}
function Link({href,children,light=false}:{href:string,children:React.ReactNode,light?:boolean}){
 return <a className={'pill '+(light?'bg-paper text-ink':'bg-ink text-paper')} href={href}>{children}<Arrow turn={href.startsWith('#')?90:-45}/></a>
}
function Opening(){
 const [chapter,setChapter]=useState(0)
 const [prev,last]=useState(0)
 const dialog=useRef<HTMLDialogElement>(null)
 const [label,first,end,cta,anchor]=c.chapters[chapter]
 function change(next:number){if(chapter!==next){last(chapter);setChapter(next)}}
 return <section id="inicio" className="hero relative isolate flex flex-col overflow-hidden bg-ink text-paper">
 <img className="coverphoto" src={photo(prev)} alt=""/>
 <img key={chapter} className="coverphoto entry" src={photo(chapter)} alt="" fetchPriority="high"/>
 <div className={"shade absolute inset-0 -z-10 "+(chapter?"bg-black/20":"")}/>
 <header className="mx-[5vw] flex items-center justify-between border-b border-paper/40 py-5 md:py-7">
 <button className="flex size-11 items-center justify-center rounded-full border border-paper/60 lg:hidden" aria-label="Abrir navegação" onClick={()=>dialog.current?.showModal()}><svg width="20" height="12" stroke="currentColor"><path d="M0 2h20M0 10h20"/></svg></button>
 <nav className="hidden gap-9 text-sm lg:flex">{links.slice(0,3).map(([name,id])=><a key={id} href={'#'+id}>{name}</a>)}</nav>
 <a className="logo" href="#inicio">ViLaVi<small>Café Bistrô</small></a>
 <div className="flex items-center gap-8 text-sm"><a className="hidden lg:block" href="#cultura">Programação</a><a className="bordered" href="#visita">Visite <span className="hidden sm:inline">a casa</span><Arrow turn={-45}/></a></div>
 </header>
 <dialog ref={dialog} className="m-auto w-[90%] rounded-2xl bg-paper p-7 text-ink backdrop:bg-black/60"><button className="float-right p-2" onClick={()=>dialog.current?.close()}>Fechar ×</button><nav className="clear-both flex flex-col gap-5 py-6 font-display text-3xl">{links.map(([name,id])=><a key={id} href={'#'+id} onClick={()=>dialog.current?.close()}>{name}</a>)}</nav></dialog>
 <div className="flex flex-1 flex-col justify-end px-[6vw] pb-[8svh] pt-24 md:justify-center md:pb-12">
 <div key={chapter} aria-live="polite" className="headline">
 <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-current"/>{label} · Taubaté, SP</p>
 <h1 className="mt-6 text-[clamp(4rem,9.7vw,11rem)]">{first}<br/>{end}</h1>
 <div className="mt-8"><Link light href={'#'+anchor}>{cta}</Link></div></div>
 </div>
 <div className="mx-[5vw] flex items-center justify-between gap-5 border-t border-paper/40 py-5 md:py-6">
 <div className="flex flex-1 gap-6 md:gap-[4vw]">{c.chapters.map(([title],i)=><button key={title} aria-label={'0'+(i+1)+' '+title} aria-pressed={i===chapter} onClick={()=>change(i)} className="chapter flex items-center gap-3 py-2 text-sm"><span className="text-xs">0{i+1}</span><span className="hidden md:inline">{title}</span></button>)}</div>
 <div className="flex gap-2"><button className="round" aria-label="Capítulo anterior" onClick={()=>change((chapter+2)%3)}><Arrow turn={180}/></button><button className="round" aria-label="Próximo capítulo" onClick={()=>change((chapter+1)%3)}><Arrow/></button></div></div>
 </section>
}
function Origin(){
 const ref=useRef<HTMLElement>(null)
 useEffect(()=>{
 const el=ref.current!,photos=Array.from(el.querySelectorAll('img')),media=matchMedia('(prefers-reduced-motion:reduce), (max-width:767px)')
 let raf=0
 function draw(){
  raf=0
  const r=el.getBoundingClientRect()
  if(r.bottom<0||r.top>innerHeight)return
  const p=media.matches||(navigator as Navigator&{connection?:{saveData:boolean}}).connection?.saveData?1:Math.min(1,Math.max(0,(innerHeight*.9-r.top)/(r.height-.45*innerHeight)))
  photos.forEach((pic,i)=>pic.style.transform=pose(i,p))
  el.style.setProperty('--reveal',String(Math.min(1,p*2)))
 }
 function update(){if(!raf)raf=requestAnimationFrame(draw)}
 draw();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);media.addEventListener('change',update)
 return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);media.removeEventListener('change',update)}
 },[])
 return <section ref={ref} id="origem" className="relative bg-ink text-paper md:h-[155svh] motion-reduce:md:h-auto">
 <div className="origin sticky top-0 grid min-h-[100svh] place-items-center overflow-hidden px-6 py-44 md:py-16">
 {[3,9,4,8].map((x,i)=><img key={x} src={photo(x)} loading="lazy" alt="" style={{transform:pose(i,1)}}/>)}
 <div className="relative max-w-[520px] text-center md:w-[43vw]"><p className="eyebrow">Da Mantiqueira para Taubaté</p><h2 className="mt-5">Uma fazenda,<br/>muitos sabores.</h2>
 <p className="prosecopy mx-auto my-6">Em Carmo de Minas, a família Pereira cultiva café há mais de 50 anos. Da mesma fazenda vêm grãos com notas de frutas e outros que lembram chocolate.</p>
 <p className="prosecopy mx-auto">No ViLaVi, a seleção das Irmãs Pereira acompanha as safras. A cada visita, pergunte o que chegou de novo.</p>
 <a className="textlink mt-6" href="#perfil">Descubra seu perfil <Arrow turn={90}/></a></div>
 </div></section>
}
function Menu(){
 const [active,set]=useState(0)
 const [category,pic,items]=c.menu[active] as [string,number,string[][]]
 return <section id="mesa" className="pad grid gap-10 md:grid-cols-2 md:gap-[7vw]">
 <div><p className="eyebrow">Da cozinha e do balcão</p><h2 className="mb-9 mt-4">À mesa.</h2>
 <div className="flex flex-wrap gap-2">{c.menu.map(([cat],i)=><button className={'filter '+(active===i?'bg-ink text-paper':'')} key={String(cat)} onClick={()=>set(i)} aria-pressed={active===i}>{String(cat)}</button>)}</div>
 <div className="mb-8 mt-4" aria-live="polite">{items.map(([item,body])=><div className="border-b border-ink/25 py-6" key={item}><h3>{item}</h3><p className="prosecopy mt-2">{body}</p></div>)}</div>
 <a className="textlink" href={wa('Quais são as opções e preços de '+category.toLowerCase()+' hoje?')}>Consultar opções e preços <Arrow turn={-45}/></a></div>
 <figure className="relative md:order-first"><img key={pic} src={photo(pic)} alt="" className="h-[44svh] w-full rounded-t-full object-cover md:h-[min(48vw,700px)]" loading="lazy"/><figcaption className="mt-3 text-center text-xs">Foto ilustrativa · A seleção varia com o dia.</figcaption></figure>
 </section>
}
function Embed({src,title,style,video=false}:{src:string,title:string,style:string,video?:boolean}){
 const ref=useRef<HTMLDivElement>(null)
 const [ready,show]=useState(false)
 useEffect(()=>{
   if(!('IntersectionObserver' in window)){show(true);return}
   const observer=new IntersectionObserver(([entry])=>{
     if(entry.isIntersecting){show(true);observer.disconnect()}
   },{rootMargin:'240px'})
   if(ref.current)observer.observe(ref.current)
   return ()=>observer.disconnect()
 },[])
 return <div ref={ref} className={style}>{ready?<iframe key={src} data-studio-video={video?'true':undefined} className="block size-full rounded-xl" title={title} src={src} allowFullScreen allow="encrypted-media; picture-in-picture" />:<div className="grid size-full place-items-center text-ink">{title}</div>}</div>
}
function Reel({code,title,wide=false}:{code:string,title:string,wide?:boolean}){
 return <div className="min-w-0"><Embed video style={'mx-auto block w-full rounded-xl bg-white '+(wide?'aspect-video min-h-[390px]':'h-[595px] max-w-[450px]')} src={'https://www.instagram.com/reel/'+code+'/embed/'} title={'ViLaVi · '+title} />
 <a className="textlink mt-3 text-sm" href={ig+'reel/'+code+'/'}>Assistir no Instagram <Arrow turn={-45}/></a></div>
}
function Films(){
 const [active,set]=useState(0)
 return <section id="filmes" className="pad grid items-center gap-10 bg-ink text-paper md:grid-cols-2">
 <div><p className="eyebrow">@vilavicafebistro</p><h2 className="mb-8 mt-5">Por aqui.</h2>
 {c.films.map(([code,title,type],i)=><button key={code} className="group flex w-full items-center justify-between border-t border-paper/35 py-5 text-left" onClick={()=>{set(i);if(innerWidth<768)document.getElementById('player')?.scrollIntoView({block:'center'})}} aria-pressed={i===active}><span><span className="eyebrow">{type}</span><span className="mt-1 block font-display text-xl md:text-2xl">{title}</span></span><span className={'round '+(i===active?'bg-paper text-ink':'')}><Arrow/></span></button>)}</div>
 <div id="player"><Reel code={c.films[active][0]} title={c.films[active][1]}/></div></section>
}
function Quiz(){
 const [q,set]=useState(-1)
 const options=[['Frutado','Peça um grão com notas de frutas e compare o aroma da xícara quente com o do café morno.'],['Chocolate','Procure um lote com notas de chocolate. Experimente primeiro sem açúcar para perceber a doçura do grão.'],['Quero descobrir','Conte ao barista como toma café em casa. Peça uma sugestão da safra atual para experimentar um sabor diferente.']]
 return <section className="pad text-center" id="perfil"><p className="eyebrow">Seu perfil de café</p><h2 className="mx-auto mt-5 max-w-[15em]">O que você gosta de sentir na xícara?</h2>
 <div className="my-8 flex flex-wrap justify-center gap-2">{options.map(([name],i)=><button className={'filter '+(q===i?'bg-ink text-paper':'')} key={name} onClick={()=>set(i)} aria-pressed={q===i}>{name}</button>)}</div><p aria-live="polite" className="prosecopy mx-auto min-h-20">{q<0?'Escolha um sabor para levar uma sugestão ao balcão.':options[q][1]}</p></section>
}
function Calendar(){
 const [today,set]=useState('')
 useEffect(()=>{set(new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date()))},[])
 return <section className="pad" id="cultura">
 <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow">Programação cultural · Dezembro de 2026</p><h2 className="mt-5">Arte na casa.</h2></div><a href={ig} className="textlink">Conferir a agenda atual <Arrow turn={-45}/></a></div>
 {c.events.map(([date,when,title,text],i)=><article key={date} className="grid gap-3 border-t border-ink/30 py-7 md:grid-cols-[1fr_2fr_2fr] md:gap-8"><div><time dateTime={date} className="eyebrow">{when}</time><div className="mt-1 text-xs">{today&&today>(i===0?'2026-12-20':i===3?'2026-12-06':date)?'Evento passado':'Consulte a programação'}</div></div><h3>{title}</h3><p className="prosecopy">{text}</p></article>)}
 </section>
}
export default function Home(){
 return <main>
 <Opening/><Origin/><Menu/>
 <section id="globinho" className="pad grid items-center gap-9 bg-brand text-paper md:grid-cols-[.85fr_1.15fr] md:gap-[6vw]">
 <div><p className="eyebrow">Método de preparo · Sifão</p><h2 className="my-5">Café no<br/>Globinho.</h2><p className="prosecopy">A água sobe pelo vidro, encontra o café e volta para o globo de baixo. Na mesa, dá para ver a bebida ganhar cor antes do primeiro gole.</p><p className="prosecopy my-5">A casa divulga esse preparo das 13h às 15h. Confirme antes de vir.</p><a href={wa('Vai ter café no Globinho hoje?')} className="textlink">Consultar o preparo de hoje <Arrow turn={-45}/></a></div>
 <Reel code="Dgmzj3iBk1p" title="O preparo no Globinho" wide/></section>
 <Quiz/><Films/><Calendar/>
 <section id="encomendas" className="pad grid items-center gap-10 bg-brand text-paper md:grid-cols-2 md:gap-[7vw]">
 <div><p className="eyebrow">Encomendas · Retirada no bistrô</p><h2 className="my-5">ViLaVi pra levar.</h2><p className="prosecopy mb-8">Vai reunir a família? O bolo de nozes faz parte das encomendas de fim de ano. Consulte os sabores disponíveis, o tamanho e a data de retirada.</p><Link light href={wa('Quero encomendar um bolo. Podemos conversar sobre sabores, tamanhos e retirada?')}>Encomendar um bolo</Link></div>
 <div className="mx-auto w-full max-w-[420px]"><Embed title="Bolo de nozes do ViLaVi" style="h-[min(133vw,535px)] w-full rounded-xl bg-white bg-white" src="https://www.instagram.com/p/DgDB7_9BRgM/embed/"/><a className="textlink mt-3" href={ig+'p/DgDB7_9BRgM/'}>Ver o bolo no Instagram <Arrow turn={-45}/></a></div>
 </section>
 <section className="pad grid items-center gap-10 md:grid-cols-2 md:gap-[7vw]" id="grupos"><img src={photo(2)} alt="" className="aspect-[5/4] w-full rounded-t-full object-cover" loading="lazy"/><div><p className="eyebrow">Reservas e confraternizações</p><h2 className="my-5">Quem vem com você?</h2><p className="prosecopy mb-8">Para uma mesa entre amigos ou um encontro da equipe, conte pra gente a data, o horário e quantas pessoas vêm. A casa confirma a disponibilidade pelo WhatsApp.</p><Link href={wa('Quero combinar um encontro no bistrô. Podemos falar sobre datas e número de pessoas?')}>Consultar reserva</Link></div></section>
 <section id="visita" className="pad grid gap-10 bg-ink text-paper md:grid-cols-2">
 <div><p className="eyebrow">Chácara do Visconde · Taubaté, SP</p><h2 className="my-5">Vem pro ViLaVi.</h2><p className="prosecopy">Av. Monteiro Lobato, 163<br/>Perto do Sítio do Picapau Amarelo.</p><a className="textlink mt-5" href={directions}>Abrir no Google Maps <Arrow turn={-45}/></a></div>
 <div className="self-end md:justify-self-end">
 <p className="mb-2">Consulte o horário antes da visita</p><a className="mb-6 block font-display text-3xl" href={'tel:+'+c.number}>(12) 99797-0776</a><Link light href={wa('Qual é o horário de atendimento hoje?')}>Chamar no WhatsApp</Link>
 <div className="mt-6 flex gap-6 text-sm underline underline-offset-4"><a href={ig}>Instagram</a><a href="#mesa">Explorar o menu</a><a href="#inicio">Voltar ao topo</a></div></div>
 </section><footer className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/30 bg-ink px-[7vw] py-7 text-xs text-paper"><span className="font-display text-2xl">ViLaVi</span><p>Prévia independente · Fotos de banco ilustrativas · Publicações de @vilavicafebistro</p></footer>
 </main>
}
