// Amostras do fade da Delta, normalizadas no primeiro segundo da troca.
export const stops = [0,.261,.397,.622,.808,1]
export const alpha = [0,0,.033,.504,.937,1]
export const fade = [1,.927,.742,.209,.027,0]
export const duration = [12000,14600,12000]
export function frames(enter){
 return stops.map((offset,i)=>{
 const opacity = (enter?alpha:fade)[i]
 const y=(enter?40:-40)*(1-opacity)
 return {offset,opacity,transform:'translateY('+y+'px) scale('+(enter?1.1-.05*opacity:1.05)+')'}
 })
}
