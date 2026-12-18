import './globals.css'
import c from '../../content/site.json'
export const metadata={title:c.name+' | Taubaté, SP',description:c.desc,robots:{index:false,follow:false},alternates:{canonical:'https://freela-mgmt.github.io/'+c.slug+'/'}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><head><link rel="preload" as="image" href={'/'+c.slug+'/media/6201667.webp'} fetchPriority="high"/><link rel="preload" as="font" href={'/'+c.slug+'/media/0.woff2'} type="font/woff2" crossOrigin="anonymous" /></head><body className="bg-paper font-body text-ink">{children}</body></html>}
