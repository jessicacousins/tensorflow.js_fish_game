import './CoralReef.css'

function CoralBranch({x,y,color,height,delay=0}) {
  return (
    <div className="coral-branch" style={{left:x,bottom:y,animationDelay:`${delay}s`}}>
      <svg viewBox="0 0 60 100" width="60" height={height}>
        <path d="M30 100 Q28 80 30 60 Q32 40 28 20" stroke={color} strokeWidth="8" fill="none" strokeLinecap="round"/>
        <path d="M30 70 Q20 55 14 40" stroke={color} strokeWidth="5" fill="none" strokeLinecap="round"/>
        <path d="M30 60 Q42 48 46 32" stroke={color} strokeWidth="5" fill="none" strokeLinecap="round"/>
        <path d="M30 80 Q15 72 10 60" stroke={color} strokeWidth="3.5" fill="none" strokeLinecap="round"/>
        <circle cx="28" cy="20" r="5" fill={color} opacity=".9"/>
        <circle cx="14" cy="40" r="4" fill={color} opacity=".85"/>
        <circle cx="46" cy="32" r="4" fill={color} opacity=".85"/>
        <circle cx="10" cy="60" r="3" fill={color} opacity=".8"/>
      </svg>
    </div>
  )
}
function BrainCoral({x,size=60,color='#cc7a4d',delay=0}) {
  return (
    <div className="brain-coral" style={{left:x,bottom:'58px',width:size,height:size*.7,animationDelay:`${delay}s`}}>
      <svg viewBox="0 0 100 70" width={size} height={size*.7}>
        <ellipse cx="50" cy="35" rx="48" ry="33" fill={color}/>
        {[15,25,35,45,55,65,75,85].map((x2,i)=>(
          <path key={i} d={`M${x2} 10 Q${x2+(i%2===0?6:-6)} 35 ${x2} 62`} fill="none" stroke={`${color}88`} strokeWidth="3" strokeLinecap="round"/>
        ))}
        <ellipse cx="50" cy="28" rx="35" ry="18" fill="rgba(255,255,255,.12)"/>
      </svg>
    </div>
  )
}
function TubeCoral({x,color='#ff6b9d',count=5,delay=0}) {
  return (
    <div className="tube-coral" style={{left:x,bottom:'58px',animationDelay:`${delay}s`}}>
      <svg viewBox="0 0 80 70" width="80" height="70">
        {Array.from({length:count}).map((_,i)=>{
          const tx=12+i*14, h=35+Math.sin(i*1.2)*15
          return (
            <g key={i}>
              <path d={`M${tx} 70 Q${tx+4} ${70-h/2} ${tx} ${70-h}`} stroke={color} strokeWidth="6" fill="none" strokeLinecap="round"/>
              {[-6,-3,0,3,6].map((dx,j)=>(
                <path key={j} d={`M${tx} ${70-h} Q${tx+dx*1.5} ${70-h-10} ${tx+dx} ${70-h-16}`} stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity=".8"/>
              ))}
              <circle cx={tx} cy={70-h} r="4" fill={color} opacity=".9"/>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
function Seaweed({x,height,color='#2d6a4f',delay=0}) {
  const segs = Math.floor(height/30)
  let d=`M6 ${height}`
  for(let i=0;i<segs;i++){
    const curve=i%2===0?18:-10
    d+=` Q${6+curve} ${height-(i+.5)*30} 6 ${height-(i+1)*30}`
  }
  return (
    <div className="seaweed-stalk" style={{left:x,bottom:'58px',animationDelay:`${delay}s`,animationDuration:`${2.5+delay*.3}s`}}>
      <svg viewBox={`0 0 30 ${height}`} width="30" height={height}>
        <path d={d} stroke={color} strokeWidth="10" fill="none" strokeLinecap="round"/>
        <path d={d} stroke={`${color}aa`} strokeWidth="5" fill="none" strokeLinecap="round" opacity=".6"/>
      </svg>
    </div>
  )
}
function SandyBottom({isNight}) {
  const sandColor = isNight
    ? 'linear-gradient(180deg,#6b5a3a 0%,#7a6344 40%,#8a7050 100%)'
    : 'linear-gradient(180deg,#c8a96e 0%,#d4b47a 40%,#e0c080 100%)'
  const shells = [
    {l:'5%',s:28,c:'#e8c87a',t:0},{l:'15%',s:22,c:'#f97316',t:1},{l:'28%',s:30,c:'#d4a054',t:2},
    {l:'40%',s:20,c:'#fbbf24',t:0},{l:'52%',s:26,c:'#e8c87a',t:1},{l:'63%',s:28,c:'#f97316',t:2},
    {l:'74%',s:24,c:'#d4a054',t:0},{l:'83%',s:30,c:'#fbbf24',t:1},{l:'93%',s:22,c:'#e8c87a',t:2},
  ]
  return (
    <div className="sandy-bottom">
      <div className="sand-layer" style={{background:sandColor}}/>
      <div className="sand-details">
        {shells.map((sh,i)=>(
          <div key={i} style={{position:'absolute',left:sh.l,bottom:'28px'}}>
            <svg viewBox="0 0 40 26" width={sh.s} height={sh.s*.65}>
              {sh.t===0&&<><ellipse cx="20" cy="13" rx="18" ry="11" fill={sh.c} opacity=".85"/>
                <path d="M4 13 Q20 4 36 13" stroke="rgba(0,0,0,.2)" strokeWidth="1" fill="none"/>
                <path d="M7 13 Q20 6 33 13" stroke="rgba(0,0,0,.15)" strokeWidth=".8" fill="none"/></>}
              {sh.t===1&&<><path d="M2 20 Q20 5 38 20 Q20 26 2 20 Z" fill={sh.c} opacity=".85"/>
                <path d="M5 19 Q20 8 35 19" fill="none" stroke="rgba(0,0,0,.15)" strokeWidth=".8"/></>}
              {sh.t===2&&<><ellipse cx="22" cy="13" rx="16" ry="9" fill={sh.c} opacity=".85"/>
                <path d="M8 12 Q15 6 28 10 Q36 8 36 14" fill="rgba(255,255,255,.2)" opacity=".6"/></>}
            </svg>
          </div>
        ))}
        {[8,20,35,48,62,75,88].map((l,i)=>(
          <div key={i} style={{position:'absolute',left:`${l}%`,bottom:'22px',
            width:8+(i%3)*4,height:5+(i%3)*2,borderRadius:'50%',
            background:['#607080','#708090','#506070'][i%3],opacity:.7}}/>
        ))}
      </div>
    </div>
  )
}
export default function CoralReef({isNight=false}) {
  const n = isNight
  return (
    <div className="coral-reef">
      <SandyBottom isNight={isNight}/>
      <CoralBranch x="5%" y="58px" color={n?'#cc4466':'#ff6b6b'} height={90} delay={0}/>
      <CoralBranch x="8%" y="58px" color={n?'#bb5522':'#ff8e53'} height={70} delay={.3}/>
      <CoralBranch x="15%" y="58px" color={n?'#886600':'#ffd93d'} height={100} delay={.6}/>
      <CoralBranch x="60%" y="58px" color={n?'#cc4466':'#ff6b6b'} height={85} delay={.2}/>
      <CoralBranch x="63%" y="58px" color={n?'#bb5522':'#ff8e53'} height={65} delay={.5}/>
      <CoralBranch x="75%" y="58px" color={n?'#886600':'#ffd93d'} height={95} delay={.8}/>
      <CoralBranch x="82%" y="58px" color={n?'#cc4466':'#ef4444'} height={75} delay={.1}/>
      <CoralBranch x="91%" y="58px" color={n?'#bb5522':'#fb923c'} height={80} delay={.4}/>
      <BrainCoral x="25%" size={70} color={n?'#9a5a30':'#cc7a4d'} delay={0}/>
      <BrainCoral x="50%" size={55} color={n?'#8a4a20':'#bc6a3d'} delay={.4}/>
      <BrainCoral x="84%" size={65} color={n?'#9a5a30':'#cc7a4d'} delay={.2}/>
      <TubeCoral x="20%" color={n?'#dd4488':'#ff6b9d'} count={6} delay={0}/>
      <TubeCoral x="38%" color={n?'#7744cc':'#a855f7'} count={4} delay={.3}/>
      <TubeCoral x="68%" color={n?'#dd4488':'#ff6b9d'} count={5} delay={.6}/>
      <TubeCoral x="86%" color={n?'#22aacc':'#38bdf8'} count={4} delay={.2}/>
      <Seaweed x="11%" height={120} color={n?'#1d4f38':'#2d6a4f'} delay={0}/>
      <Seaweed x="13%" height={90} color={n?'#2a6648':'#40916c'} delay={.5}/>
      <Seaweed x="32%" height={110} color={n?'#1d4f38':'#2d6a4f'} delay={.3}/>
      <Seaweed x="46%" height={130} color={n?'#1d4f38':'#2d6a4f'} delay={.1}/>
      <Seaweed x="56%" height={100} color={n?'#2a6648':'#40916c'} delay={.4}/>
      <Seaweed x="71%" height={115} color={n?'#1d4f38':'#2d6a4f'} delay={.6}/>
      <Seaweed x="93%" height={95} color={n?'#2a6648':'#52b788'} delay={.2}/>
    </div>
  )
}
