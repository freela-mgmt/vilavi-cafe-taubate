// Position along the same four trajectories in the site and the editable scene.
export function pose(i, progress) {
  const [x,y,angle,drift] = [[-1,-1,-10,1],[1,-1,8,.75],[-1,1,7,.7],[1,1,-7,1]][i]
  const p = Math.min(1,Math.max(0,progress))
  const t = p*p*(3-2*p)
  return 'translate(-50%,-50%) translate('+x*(14+23*t*drift)+'vw,'+y*(10+16*t)+'vh) rotate('+angle*(.3+t)+'deg) scale('+(.78+.24*t)+')'
}
