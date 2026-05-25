export function ClownFish({size=70,flipX=false,style={}}) {
  return (
    <svg viewBox="0 0 100 70" width={size} height={size*.7} style={{transform:flipX?'scaleX(-1)':'none',...style}}>
      <ellipse cx="50" cy="35" rx="34" ry="22" fill="#ff6b35"/>
      <ellipse cx="50" cy="35" rx="6" ry="20" fill="white" opacity=".9"/>
      <ellipse cx="32" cy="35" rx="5" ry="16" fill="white" opacity=".85"/>
      <polygon points="84,35 100,18 100,52" fill="#ff6b35"/>
      <path d="M30 16 Q45 5 58 16" fill="#ff6b35" style={{animation:'fin-flutter .9s ease-in-out infinite'}}/>
      <circle cx="22" cy="30" r="5.5" fill="white"/>
      <circle cx="21" cy="29" r="3" fill="#1a1a1a"/>
      <circle cx="20" cy="28" r="1.2" fill="white"/>
      <path d="M13 36 Q18 41 24 37" stroke="#1a1a1a" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <ellipse cx="45" cy="28" rx="18" ry="10" fill="rgba(255,255,255,.15)" opacity=".8"/>
    </svg>
  )
}
export function BlueTang({size=65,flipX=false,style={}}) {
  return (
    <svg viewBox="0 0 100 70" width={size} height={size*.7} style={{transform:flipX?'scaleX(-1)':'none',...style}}>
      <ellipse cx="48" cy="35" rx="30" ry="22" fill="#1d6fa6"/>
      <ellipse cx="48" cy="32" rx="22" ry="14" fill="#2196d3" opacity=".7"/>
      <polygon points="82,35 100,20 100,50" fill="#ffd93d"/>
      <path d="M25 16 Q48 8 70 16" fill="#ffd93d" style={{animation:'fin-flutter 1.1s ease-in-out infinite'}}/>
      <circle cx="22" cy="30" r="6" fill="white"/>
      <circle cx="21" cy="29" r="3.5" fill="#0a1a2e"/>
      <circle cx="20" cy="28" r="1.5" fill="white"/>
      <path d="M13 37 Q19 42 25 38" stroke="#0a1a2e" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  )
}
export function AngelFish({size=60,flipX=false,style={}}) {
  return (
    <svg viewBox="0 0 80 100" width={size*.8} height={size} style={{transform:flipX?'scaleX(-1)':'none',...style}}>
      <ellipse cx="40" cy="55" rx="22" ry="30" fill="#ffd93d"/>
      <rect x="28" y="28" width="5" height="54" rx="3" fill="#1a1a1a" opacity=".7"/>
      <rect x="46" y="28" width="5" height="54" rx="3" fill="#1a1a1a" opacity=".7"/>
      <path d="M28 30 Q40 0 52 30" fill="#ffd93d" stroke="#c8a000" strokeWidth="1.5" style={{animation:'fin-flutter 1.2s ease-in-out infinite'}}/>
      <path d="M28 80 Q40 100 52 80" fill="#ffd93d" stroke="#c8a000" strokeWidth="1.5"/>
      <path d="M62 42 Q80 30 78 55 Q80 80 62 68 Z" fill="#ffd93d"/>
      <circle cx="24" cy="50" r="6" fill="white"/>
      <circle cx="23" cy="49" r="3.5" fill="#1a1a1a"/>
      <circle cx="22" cy="48" r="1.5" fill="white"/>
    </svg>
  )
}
export function PufferFish({size=55,flipX=false,style={}}) {
  const spines = Array.from({length:12},(_,i)=>{
    const a=(i*30*Math.PI)/180, x1=42+Math.cos(a)*30, y1=40+Math.sin(a)*30
    const x2=42+Math.cos(a)*40, y2=40+Math.sin(a)*40
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5a8f5a" strokeWidth="2" strokeLinecap="round"/>
  })
  return (
    <svg viewBox="0 0 90 80" width={size} height={size*.89} style={{transform:flipX?'scaleX(-1)':'none',...style}}>
      <circle cx="42" cy="40" r="30" fill="#8fbc8f"/>
      {spines}
      <polygon points="72,40 90,28 90,52" fill="#6ab66a"/>
      <circle cx="28" cy="35" r="6" fill="white"/>
      <circle cx="27" cy="34" r="3.5" fill="#1a1a1a"/>
      <circle cx="26" cy="33" r="1.5" fill="white"/>
      <ellipse cx="20" cy="44" rx="6" ry="4" fill="#ffaaaa"/>
    </svg>
  )
}
export function Seahorse({size=70,flipX=false,style={}}) {
  return (
    <svg viewBox="0 0 50 100" width={size*.5} height={size} style={{transform:flipX?'scaleX(-1)':'none',...style}}>
      <path d="M28 20 Q38 35 35 50 Q32 65 22 75 Q15 82 18 90" fill="none" stroke="#d4a017" strokeWidth="12" strokeLinecap="round"/>
      <ellipse cx="24" cy="16" rx="12" ry="10" fill="#d4a017"/>
      <rect x="8" y="12" width="16" height="6" rx="3" fill="#d4a017"/>
      <path d="M18 7 L22 2 L26 7 L30 2 L34 7" stroke="#c49010" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M28 22 Q38 18 36 28" fill="#f0c040" stroke="#c49010" strokeWidth="1" style={{animation:'fin-flutter .7s ease-in-out infinite'}}/>
      <circle cx="18" cy="14" r="4" fill="white"/>
      <circle cx="17" cy="13" r="2" fill="#1a1a1a"/>
    </svg>
  )
}
export function Jellyfish({size=70,flipX=false,style={}}) {
  const tentacles = [20,28,36,44,52,60].map((x,i)=>(
    <path key={i} d={`M${x} 50 Q${x+(i%2===0?6:-6)} ${65+i*4} ${x} ${80+i*5}`} fill="none" stroke="rgba(200,100,200,.7)" strokeWidth="2" strokeLinecap="round"/>
  ))
  return (
    <svg viewBox="0 0 80 100" width={size} height={size*1.25} style={{transform:flipX?'scaleX(-1)':'none',...style}}>
      <path d="M10 40 Q40 0 70 40 Q60 50 40 50 Q20 50 10 40 Z" fill="rgba(200,100,200,.6)"/>
      <path d="M20 38 Q40 15 60 38" fill="none" stroke="rgba(255,200,255,.6)" strokeWidth="3"/>
      {tentacles}
      <circle cx="34" cy="32" r="3" fill="rgba(100,0,100,.5)"/>
      <circle cx="46" cy="32" r="3" fill="rgba(100,0,100,.5)"/>
      <path d="M32 40 Q40 44 48 40" stroke="rgba(100,0,100,.5)" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M10 40 Q40 0 70 40 Q60 50 40 50 Q20 50 10 40 Z" fill="rgba(255,180,255,.15)" style={{animation:'bioluminescence 2s ease-in-out infinite'}}/>
    </svg>
  )
}
export function UserFishSVG({size=90,direction=1,speedX=0,speedY=0,style={}}) {
  const leaning=Math.max(-20,Math.min(20,speedY*-3))
  const wagSpeed=Math.abs(speedX)>.5?.3:.8
  return (
    <svg viewBox="0 0 120 80" width={size} height={size*.67}
      style={{transform:`scaleX(${direction}) rotate(${leaning}deg)`,filter:'drop-shadow(0 0 12px rgba(56,189,248,.8))',...style}}>
      <ellipse cx="60" cy="40" rx="52" ry="35" fill="rgba(56,189,248,.12)" style={{animation:'pulse-glow 2s ease-in-out infinite'}}/>
      <ellipse cx="58" cy="40" rx="40" ry="26" fill="#38bdf8"/>
      <ellipse cx="50" cy="34" rx="28" ry="16" fill="#7dd3fc" opacity=".5"/>
      <polygon points="98,40 120,22 120,58" fill="#0ea5e9" style={{animation:`tail-wag ${wagSpeed}s ease-in-out infinite`}}/>
      <path d="M35 17 Q55 4 72 17" fill="#7dd3fc" style={{animation:'fin-flutter .8s ease-in-out infinite'}}/>
      <path d="M40 62 Q55 74 65 62" fill="#7dd3fc" opacity=".7"/>
      <ellipse cx="52" cy="46" rx="14" ry="7" fill="#0ea5e9" opacity=".6" style={{animation:'fin-flutter .6s ease-in-out infinite .2s'}}/>
      <circle cx="28" cy="35" r="9" fill="white"/>
      <circle cx="26" cy="33" r="5" fill="#1e3a5f"/>
      <circle cx="24.5" cy="31.5" r="2.5" fill="white"/>
      <path d="M16 43 Q23 50 30 44" stroke="#1e3a5f" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <ellipse cx="54" cy="36" rx="24" ry="12" fill="rgba(255,255,255,.2)" opacity=".7"/>
      <circle cx="8" cy="30" r="3.5" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="1.5"/>
    </svg>
  )
}
