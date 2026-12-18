'use client'
import {useState,useRef,useEffect} from 'react'
import menu from '../../content/menu.json'
import c from '../../content/site.json'
import {frames,duration} from './scene'
const photo=(i:number)=>'/'+c.slug+'/media/'+i+'.webp'
const wa=(msg:string)=>'https://wa.me/'+c.number+'?text='+encodeURIComponent('Oi, pessoal do ViLaVi! '+msg)
const ig='https://www.instagram.com/vilavicafebistro/'
const links=[['A casa','origem'],['Cardápio','cardapio-digital'],['Bastidores','filmes'],['Programação','cultura'],['Visitar','visita']]
const directions='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.name+' '+c.address)
function Arrow({turn=0}:{turn?:number}){
 return <svg aria-hidden="true" style={{transform:'rotate('+turn+'deg)'}} width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
}
function Link({href,children,light=false}:{href:string,children:React.ReactNode,light?:boolean}){
 return <a className={'pill '+(light?'bg-paper text-ink':'bg-ink text-paper')} href={href}>{children}<Arrow turn={href.startsWith('#')?90:-45}/></a>
}
const asset=(file:string)=>'/'+c.slug+'/media/'+file
const thumb=(name:string|number)=>asset('t'+name+'.webp')
const covers=['6201667','1','7699723']
function Opening(){
 const [chapter,set]=useState(0),[paused,pause]=useState(false),[visible,show]=useState(false)
 const ref=useRef<HTMLElement>(null), dialog=useRef<HTMLDialogElement>(null),current=useRef(0)
 const [label,first,end,cta,anchor]=c.chapters[chapter]
 const playing=visible&&!paused
 function change(i:number){
  if(current.current===i)return
  const layers=ref.current!.querySelectorAll<HTMLElement>('.take')
  layers.forEach((el,k)=>{
   el.getAnimations().forEach(a=>a.cancel())
   if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&(k===i||k===current.current))el.animate(frames(k===i),{duration:1000})
  })
  current.current=i;set(i)
  const track=ref.current!.querySelector<HTMLElement>('.indices')!
  track.scrollTo({left:(track.children[i] as HTMLElement).offsetLeft-20,behavior:'instant'})
 }
 useEffect(()=>{
  const mq=matchMedia('(prefers-reduced-motion: reduce)')
  function preference(){pause(mq.matches||!!(navigator as Navigator&{connection?:{saveData:boolean}}).connection?.saveData)}
  preference();mq.addEventListener('change',preference)
  const observer=new IntersectionObserver(([entry])=>show(entry.isIntersecting))
  observer.observe(ref.current!)
  return()=>{observer.disconnect();mq.removeEventListener('change',preference)}
 },[])
 useEffect(()=>{
  ref.current!.querySelectorAll('video').forEach(video=>{
   if(playing&&Number(video.dataset.index)===chapter)void video.play().catch(()=>{})
   else video.pause()
  })
 },[chapter,playing])
 return <>
 <header className="mast">
 <a className="smallnav" href="#visita"><Arrow turn={-45}/> Taubaté</a>
 <nav>{links.slice(0,3).map(([name,id])=><a key={id} href={'#'+id}>{name}</a>)}</nav>
 <a className="wordmark" href="#inicio">ViLaVi<small>Café Bistrô</small></a>
 <nav><a href="#perfil">Seu café</a><a href="#cultura">Agenda</a><a href="#grupos">Reservas</a></nav>
 <button className="smallnav" aria-label="Abrir navegação" onClick={()=>dialog.current?.showModal()}>Menu <span>☰</span></button>
 </header>
 <dialog ref={dialog} className="drawer"><button onClick={()=>dialog.current?.close()}>Fechar ×</button><nav>{[...links,['Encomendas','encomendas'],['Reservas','grupos']].map(([name,id])=><a key={id} href={'#'+id} onClick={()=>dialog.current?.close()}>{name}<Arrow turn={-45}/></a>)}</nav></dialog>
 <section id="inicio" ref={ref} className={paused?'paused':''}>
 <div className="hero">
 {covers.map((clip,i)=><div key={clip} className="take" style={{opacity:chapter===i?1:0}}>
 {i===1?<img src={photo(1)} fetchPriority="low" alt=""/>:<video muted playsInline loop data-index={i} preload="none" poster={asset(clip+'.webp')} aria-hidden="true">
 {i===0&&<source media="(max-width:640px)" src={asset('clip5870.mp4')}/>}<source src={asset(clip+'.mp4')}/></video>}</div>)}
 <div className="shade absolute inset-0"/>
 <div className="headline" key={chapter}>
 <h1>{first}<br/>{end}</h1>
 <Link light href={'#'+anchor}>{cta}</Link>
 </div>
 <aside className="quick">
 <a href="#mesa"><span>Menu <Arrow turn={-45}/></span><img src={thumb(5)} alt=""/>Doces da casa</a>
 <a href="#globinho"><img src={thumb(7)} alt=""/>Café no Globinho <Arrow turn={-45}/></a>
 <a href="#cultura"><img src={thumb(2)} alt=""/><span>Arte na casa<small>Veja a agenda do bistrô</small></span><Arrow turn={-45}/></a>
 </aside>
 <div className="lower"><div className="indices">{c.chapters.map(([title],i)=><button key={title} aria-pressed={i===chapter} onClick={()=>change(i)}>
 <img src={thumb(covers[i])} alt=""/><span><small>0{i+1}</small>{title}</span>
 {i===chapter&&<i style={{animationDuration:duration[i]+'ms',animationPlayState:playing?'running':'paused'}} onAnimationEnd={()=>change((chapter+1)%3)}/>}</button>)}</div>
 <button className="round" aria-label={paused?'Reproduzir capítulos':'Pausar capítulos'} onClick={()=>pause(!paused)}>{paused?'▶':'Ⅱ'}</button></div>
 </div>
 <div className="strip"><div>{[0,1].map(k=><div key={k} aria-hidden={k?true:undefined}>{c.highlights.map(([text,pic,id])=><a tabIndex={k?-1:0} href={'#'+id} key={text}><img src={thumb(pic)} loading="lazy" alt=""/><span>{text}<Arrow turn={-45}/></span></a>)}</div>)}</div></div>
 </section></>
}
function Origin(){
 return <section id="origem">
 <div className="story"><p className="eyebrow">Da Mantiqueira para Taubaté</p><h2>Uma fazenda,<br/>muitos sabores.</h2>
 <Link light href="#perfil">Descubra seu perfil</Link>
 <p>Em Carmo de Minas, a família Pereira cultiva café há mais de 50 anos. Da mesma fazenda vêm grãos com notas de frutas e outros que lembram chocolate.</p></div>
 <div className="album">{[1,8,3,7,5,2,0,4,9,3].map((n,i)=><img key={i} src={photo(n)} alt="" loading="lazy" style={{animationDelay:-i*.77+'s'}}/>)}</div>
 <p className="cropnote">A seleção das Irmãs Pereira acompanha as safras. Pergunte o que chegou ao moinho hoje.</p>
 </section>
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
 return <div ref={ref} className={style+' playerbox'}>{ready?<iframe key={src} data-studio-video={video?'true':undefined} className="block size-full rounded-xl" title={title} src={src} allowFullScreen allow="encrypted-media; picture-in-picture" />:<div className="grid size-full place-items-center text-ink">{title}</div>}</div>
}
function Reel({code,title,wide=false}:{code:string,title:string,wide?:boolean}){
 return <div className="min-w-0"><Embed video style={'mx-auto block w-full rounded-xl bg-white '+(wide?'aspect-video min-h-[390px]':'h-[595px] max-w-[450px]')} src={'https://www.instagram.com/reel/'+code+'/embed/'} title={'ViLaVi · '+title} />
 <a className="textlink mt-3 text-sm" href={ig+'reel/'+code+'/'}>Assistir no Instagram <Arrow turn={-45}/></a></div>
}
function Films(){
 const [active,set]=useState(0)
 return <section id="filmes">
 <div className="filmstrip" aria-hidden="true">{[2,3,8,5,1,0,7,4].map(i=><img loading="lazy" src={photo(i)} key={i} alt=""/>)}</div>
 <div className="cinema">
 <div><p className="eyebrow">@vilavicafebistro</p><h2 className="mb-8 mt-5">Dentro do ViLaVi.</h2>
 {c.films.map(([code,title,type],i)=><button key={code} className="group flex w-full items-center justify-between border-t border-paper/35 py-5 text-left" onClick={()=>{set(i);if(innerWidth<768)document.getElementById('player')?.scrollIntoView({block:'center'})}} aria-pressed={i===active}><span><span className="eyebrow">{type}</span><span className="mt-1 block font-display text-xl md:text-2xl">{title}</span></span><span className={'round '+(i===active?'bg-paper text-ink':'')}><Arrow/></span></button>)}</div>
 <div id="player"><Reel code={c.films[active][0]} title={c.films[active][1]}/></div></div>
 <div className="filmstrip" aria-hidden="true">{[9,7,1,4,3,0,2,8].map(i=><img loading="lazy" src={photo(i)} key={i} alt=""/>)}</div></section>
}
function Quiz(){
 const [q,set]=useState(-1)
 useEffect(()=>{
  const orbit=document.querySelector<HTMLElement>('.orbit')!
  const io=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)orbit.animate([{scale:'.60'},{scale:'.85',offset:.58},{scale:'.92'}],{duration:1700,fill:'forwards'})
    io.disconnect()
   }
  })
  io.observe(orbit.parentElement!)
  return()=>io.disconnect()
 },[])
 const options=[['Frutado','Peça um grão com notas de frutas e compare o aroma da xícara quente com o do café morno.'],['Chocolate','Procure um lote com notas de chocolate. Experimente primeiro sem açúcar para perceber a doçura do grão.'],['Quero descobrir','Conte ao barista como toma café em casa. Peça uma sugestão da safra atual para experimentar um sabor diferente.']]
 return <section className="pad text-center" id="perfil"><div aria-hidden="true" className="orbit">{[3,4,9,5,1,8,7,0].map((n,i)=><img alt="" loading="lazy" key={n} src={photo(n)} style={{transform:"rotate("+i*45+"deg) translateX(41vmin)"}}/>)}</div><p className="eyebrow">Seu perfil de café</p><h2 className="mx-auto mt-5 max-w-[15em]">O que você gosta de sentir na xícara?</h2>
 <div className="my-8 flex flex-wrap justify-center gap-2">{options.map(([name],i)=><button className={'filter '+(q===i?'bg-ink text-paper':'')} key={name} onClick={()=>set(i)} aria-pressed={q===i}>{name}</button>)}</div><p aria-live="polite" className="prosecopy mx-auto min-h-20">{q<0?'Escolha um sabor para levar uma sugestão ao balcão.':options[q][1]}</p></section>
}
function Calendar(){
 const [today,set]=useState('')
 useEffect(()=>{set(new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date()))},[])
 return <section className="pad" id="cultura">
 <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow">Programação cultural · Dezembro de 2026</p><h2 className="mt-5">Arte na casa.</h2></div><a href={ig} className="textlink">Conferir a agenda atual <Arrow turn={-45}/></a></div>
 <div className="dates">{c.events.map(([date,when,title,text],i)=><article key={date} className="date"><div><time dateTime={date} >{when}</time><div className="mt-1 text-xs">{today&&today>(i===0?'2026-12-20':i===3?'2026-12-06':date)?'Evento passado':'Consulte a programação'}</div></div><h3>{title}</h3><p className="prosecopy">{text}</p></article>)}</div>
 </section>
}
export default function Home(){
 return <main>
 <Opening/><Origin/>
 <section id="globinho" className="pad grid items-center gap-9 bg-brand text-paper md:grid-cols-[.85fr_1.15fr] md:gap-[6vw]">
 <div><p className="eyebrow">Método de preparo · Sifão</p><h2 className="my-5">Café no<br/>Globinho.</h2><p className="prosecopy">A água sobe pelo vidro, encontra o café e volta para o globo de baixo. Na mesa, dá para ver a bebida ganhar cor antes do primeiro gole.</p><p className="prosecopy my-5">A casa divulga esse preparo das 13h às 15h. Confirme antes de vir.</p><a href={wa('Vai ter café no Globinho hoje?')} className="textlink">Consultar o preparo de hoje <Arrow turn={-45}/></a></div>
 <Reel code="Dgmzj3iBk1p" title="O preparo no Globinho" wide/></section>
 <Films/><Menu/>
 <section className="pad grid items-center gap-10 bg-ink text-paper md:grid-cols-[1fr_auto]" id="cardapio-digital">
 <div className="max-w-2xl">
 <p className="eyebrow">ViLaVi Café Bistrô</p>
 <h2 className="my-5">Cardápio digital.</h2>
 <p className="prosecopy mb-6">Escaneie o QR Code ou abra o cardápio aqui mesmo.</p>
 <Link light href={'/'+c.slug+'/cardapio/'}>Ver cardápio digital</Link>
 <p className="mt-5 max-w-md text-sm">{menu.notice}</p>
 </div>
 <div className="max-w-xs text-center">
 <img className="mx-auto w-48" src={'/'+c.slug+'/cardapio-qr.png'} alt="QR Code para o cardápio do ViLaVi Café Bistrô"/>
 <p className="my-3 text-sm">Depois de confirmar o cardápio e o endereço definitivo, imprima o QR Code e coloque uma cópia em cada mesa.</p>
 <div className="flex flex-wrap justify-center gap-x-5 text-sm underline underline-offset-4">
 <a className="py-3" download href={'/'+c.slug+'/cardapio-qr.svg'}>Baixar QR em SVG</a>
 <a className="py-3" download href={'/'+c.slug+'/mesa.pdf'}>Imprimir em PDF</a></div></div>
 </section>
 <Quiz/><Calendar/>
 <section id="encomendas" className="pad grid items-center gap-10 bg-brand text-paper md:grid-cols-2 md:gap-[7vw]">
 <div><p className="eyebrow">Encomendas · Retirada no bistrô</p><h2 className="my-5">ViLaVi pra levar.</h2><p className="prosecopy mb-8">Vai reunir a família? O bolo de nozes faz parte das encomendas de fim de ano. Consulte os sabores disponíveis, o tamanho e a data de retirada.</p><Link light href={wa('Quero encomendar um bolo. Podemos conversar sobre sabores, tamanhos e retirada?')}>Encomendar um bolo</Link></div>
 <div className="mx-auto w-full max-w-[420px]"><Embed title="Bolo de nozes do ViLaVi" style="h-[min(133vw,535px)] w-full rounded-xl bg-white bg-white" src="https://www.instagram.com/p/DgDB7_9BRgM/embed/"/><a className="textlink mt-3" href={ig+'p/DgDB7_9BRgM/'}>Ver o bolo no Instagram <Arrow turn={-45}/></a></div>
 </section>
 <section className="pad" id="grupos"><img src={photo(2)} alt="" className="object-cover" loading="lazy"/><div><p className="eyebrow">Reservas e confraternizações</p><h2 className="my-5">Quem vem com você?</h2><p className="prosecopy mb-8">Para uma mesa entre amigos ou um encontro da equipe, conte pra gente a data, o horário e quantas pessoas vêm. A casa confirma a disponibilidade pelo WhatsApp.</p><Link href={wa('Quero combinar um encontro no bistrô. Podemos falar sobre datas e número de pessoas?')}>Consultar reserva</Link></div></section>
 <section id="visita" className="pad grid gap-10 bg-ink text-paper md:grid-cols-2">
 <div><p className="eyebrow">Chácara do Visconde · Taubaté, SP</p><h2 className="my-5">Vem pro ViLaVi.</h2><p className="prosecopy">Av. Monteiro Lobato, 163<br/>Perto do Sítio do Picapau Amarelo.</p><a className="textlink mt-5" href={directions}>Abrir no Google Maps <Arrow turn={-45}/></a></div>
 <div className="self-end md:justify-self-end">
 <p className="mb-2">Consulte o horário antes da visita</p><a className="mb-6 block font-display text-3xl" href={'tel:+'+c.number}>(12) 99797-0776</a><Link light href={wa('Qual é o horário de atendimento hoje?')}>Chamar no WhatsApp</Link>
 <div className="mt-6 flex gap-6 text-sm underline underline-offset-4"><a href={ig}>Instagram</a><a href="#mesa">Explorar o menu</a><a href="#inicio">Voltar ao topo</a></div></div>
 </section><footer className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/30 bg-ink px-[7vw] py-7 text-xs text-paper"><span className="font-display text-2xl">ViLaVi</span><p>Prévia independente · Fotos de banco ilustrativas · Publicações de @vilavicafebistro</p></footer>
 </main>
}
