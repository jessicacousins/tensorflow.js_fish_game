import { useEffect, useRef, useState } from 'react'
import './HomeScreen.css'

function MiniFish({style={},color='#38bdf8',flipX=false}) {
  return (
    <div className="mini-fish" style={style}>
      <svg viewBox="0 0 80 50" width="80" height="50" style={{transform:flipX?'scaleX(-1)':'none'}}>
        <ellipse cx="38" cy="25" rx="26" ry="16" fill={color} opacity=".9"/>
        <polygon points="64,25 80,10 80,40" fill={color} opacity=".75"/>
        <ellipse cx="30" cy="12" rx="10" ry="5" fill={color} opacity=".6" style={{animation:'fin-flutter .8s ease-in-out infinite'}}/>
        <circle cx="20" cy="21" r="4" fill="white"/>
        <circle cx="19" cy="20" r="2" fill="#1e3a5f"/>
        <path d="M14 25 Q17 28 20 25" stroke="#1e3a5f" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <ellipse cx="38" cy="25" rx="14" ry="8" fill="rgba(255,255,255,.12)"/>
      </svg>
    </div>
  )
}

export default function HomeScreen({onEnter}) {
  const canvasRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return
    const ctx = canvas.getContext('2d'); let raf, t=0
    const resize = () => { canvas.width=window.innerWidth; canvas.height=window.innerHeight }
    resize(); window.addEventListener('resize',resize)
    function draw() {
      const {width,height}=canvas; ctx.clearRect(0,0,width,height)
      for(let r=0;r<6;r++){
        const rx=(r/6)*width+Math.sin(t*.15+r)*60
        const g=ctx.createLinearGradient(rx,0,rx+40,height*.8)
        g.addColorStop(0,'rgba(56,189,248,.10)'); g.addColorStop(1,'rgba(56,189,248,0)')
        ctx.beginPath(); ctx.moveTo(rx,0); ctx.lineTo(rx+60+Math.sin(t*.2+r)*20,height*.8)
        ctx.lineTo(rx+20,0); ctx.fillStyle=g; ctx.fill()
      }
      for(let i=0;i<12;i++){
        const cx=(Math.sin(t*.3+i*1.7)*.5+.5)*width, cy=(Math.cos(t*.2+i*2.1)*.3+.2)*height
        const rx=80+Math.sin(t*.5+i)*40
        const gr=ctx.createRadialGradient(cx,cy,0,cx,cy,rx)
        gr.addColorStop(0,'rgba(56,189,248,.10)'); gr.addColorStop(.5,'rgba(14,165,233,.05)'); gr.addColorStop(1,'rgba(0,0,0,0)')
        ctx.save(); ctx.translate(cx,cy); ctx.rotate(t*.1+i); ctx.scale(1,.4)
        ctx.beginPath(); ctx.arc(0,0,rx,0,Math.PI*2); ctx.fillStyle=gr; ctx.fill(); ctx.restore()
      }
      t+=.008; raf=requestAnimationFrame(draw)
    }
    draw()
    const readyTimer = setTimeout(()=>setReady(true),300)
    return () => { clearTimeout(readyTimer); cancelAnimationFrame(raf); window.removeEventListener('resize',resize) }
  }, [])

  const fishData = [
    {color:'#38bdf8',flipX:false},{color:'#f97316',flipX:false},{color:'#a78bfa',flipX:false},
    {color:'#34d399',flipX:true},{color:'#fbbf24',flipX:true},{color:'#f43f5e',flipX:true},
  ]
  const bubbles = Array.from({length:10},(_,i)=>({
    size:6+i%3*4, left:10+i*8, delay:i*.8, dur:8+i%3*2
  }))

  return (
    <div className="home-screen">
      <canvas ref={canvasRef} className="home-canvas"/>
      <div className="home-ocean-bg"/>
      {bubbles.map((b,i)=>(
        <div key={i} className="home-bubble" style={{
          width:b.size,height:b.size,left:`${b.left}%`,
          animationDelay:`${b.delay}s`,animationDuration:`${b.dur}s`
        }}/>
      ))}
      {fishData.map((f,i)=>(
        <MiniFish key={i} color={f.color} flipX={f.flipX} style={{
          position:'absolute', left:`${8+i*15}%`,
          top:`${20+Math.sin(i*1.3)*30}%`,
          animation:`float ${4+i*.5}s ease-in-out infinite ${i*.5}s`
        }}/>
      ))}
      <div className="home-floor">
        {['#2d6a4f','#40916c','#2d6a4f','#52b788'].map((c,i)=>(
          <div key={i} className="home-seaweed" style={{
            left:`${4+i*4}%`,height:`${90+i*15}px`,background:`linear-gradient(to top,${c},${c}88)`,
            animationDelay:`${i*.3}s`
          }}/>
        ))}
        {['#2d6a4f','#40916c','#52b788'].map((c,i)=>(
          <div key={i} className="home-seaweed" style={{
            right:`${4+i*4}%`,left:'auto',height:`${100+i*12}px`,background:`linear-gradient(to top,${c},${c}88)`,
            animationDelay:`${i*.4+.2}s`
          }}/>
        ))}
        <div className="home-sand"/>
        <div className="home-shells">
          {[15,30,50,65,82].map((l,i)=>(
            <div key={i} style={{position:'absolute',bottom:0,left:`${l}%`}}>
              <svg viewBox="0 0 30 20" width="30" height="20">
                <ellipse cx="15" cy="12" rx="13" ry="8" fill={['#e8c87a','#f97316','#fbbf24','#d4a054','#e8c87a'][i]} opacity=".8"/>
                <path d="M4 12 Q15 4 26 12" stroke="#c8a96e" strokeWidth="1" fill="none"/>
              </svg>
            </div>
          ))}
        </div>
      </div>
      <div className={`home-content${ready?' home-content--visible':''}`}>
        <div className="home-logo-fish">
          <svg viewBox="0 0 140 100" width="140" height="100" style={{animation:'pulse-glow 2.5s ease-in-out infinite'}}>
            <ellipse cx="68" cy="50" rx="44" ry="30" fill="#38bdf8"/>
            <polygon points="112,50 140,28 140,72" fill="#0ea5e9"/>
            <ellipse cx="52" cy="40" rx="18" ry="9" fill="rgba(255,255,255,.2)" style={{animation:'fin-flutter 1s ease-in-out infinite'}}/>
            <circle cx="38" cy="45" r="7" fill="white"/>
            <circle cx="36" cy="43" r="3.5" fill="#1e3a5f"/>
            <circle cx="35" cy="42" r="1.5" fill="white"/>
            <path d="M28 55 Q35 62 42 55" stroke="#1e3a5f" strokeWidth="2" fill="none" strokeLinecap="round"/>
            <ellipse cx="60" cy="44" rx="20" ry="10" fill="rgba(255,255,255,.18)" opacity=".7"/>
          </svg>
        </div>
        <h1 className="home-title">AquaDream</h1>
        <p className="home-subtitle">Become the fish. Explore the deep.</p>
        <p className="home-desc">Use your body to swim through a living coral reef.<br/>Your camera powers the journey.</p>
        <button className="home-btn" onClick={onEnter}>
          <span className="home-btn__ripple"/>
          <span className="home-btn__text">Dive In</span>
        </button>
        <p className="home-hint">Camera tracking with mouse/touch fallback</p>
      </div>
      <div className="home-surface"/>
    </div>
  )
}
