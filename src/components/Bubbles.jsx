import { useMemo } from 'react'
import './Bubbles.css'

export default function Bubbles({ count=20 }) {
  const bubbles = useMemo(() => Array.from({length:count},(_,i)=>({
    id:i, size:4+Math.random()*12, left:Math.random()*98,
    delay:Math.random()*15, duration:7+Math.random()*10,
    wobble:(Math.random()-.5)*30
  })), [count])

  return (
    <div className="bubbles-layer">
      {bubbles.map(b=>(
        <div key={b.id} className="bubble" style={{
          width:b.size, height:b.size, left:`${b.left}%`,
          animationDelay:`${b.delay}s`, animationDuration:`${b.duration}s`,
          '--wobble':`${b.wobble}px`
        }}/>
      ))}
    </div>
  )
}
