import { useState, useEffect, useRef } from 'react'
const TYPES = ['clown','blue','angel','puffer','seahorse','jellyfish']
function rndFish(id, w, h) {
  const type = TYPES[Math.floor(Math.random()*TYPES.length)]
  const vx = (.3+Math.random()*.7)*(Math.random()<.5?1:-1)
  return { id, type, x:Math.random()*w, y:80+Math.random()*(h-200),
    vx, vy:(Math.random()-.5)*.3, size:45+Math.random()*35,
    bobPhase:Math.random()*Math.PI*2 }
}
export function useAmbientFish(count=8, w=800, h=600) {
  const fishRef = useRef([])
  const [fish, setFish] = useState([])
  const rafRef = useRef(null)
  const tRef = useRef(0)
  useEffect(() => {
    fishRef.current = Array.from({length:count},(_,i)=>rndFish(i,w,h))
    function animate() {
      tRef.current += .016
      fishRef.current = fishRef.current.map(f => {
        let {x,y,vx,vy,bobPhase} = f
        x += vx
        y += vy + Math.sin(tRef.current*.8+bobPhase)*.15
        if (x<-100) x=w+80; if (x>w+100) x=-80
        if (y<60) {y=60; vy=Math.abs(vy)}
        if (y>h-130) {y=h-130; vy=-Math.abs(vy)}
        vx += (Math.random()-.5)*.015; vy += (Math.random()-.5)*.01
        vx=Math.max(-2,Math.min(2,vx)); vy=Math.max(-.8,Math.min(.8,vy))
        return {...f,x,y,vx,vy}
      })
      setFish([...fishRef.current])
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [count,w,h])
  return fish
}
