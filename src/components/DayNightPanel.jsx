import './DayNightPanel.css'
export default function DayNightPanel({isNight,autoMode,timeOfDay,onDay,onNight,onAuto}) {
  const h=Math.floor(timeOfDay*24), m=Math.floor((timeOfDay*24-h)*60)
  const timeStr=`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`
  const a=timeOfDay*Math.PI*2-Math.PI/2, r=32
  const sx=50+Math.cos(a)*r, sy=50+Math.sin(a)*r
  return (
    <div className="dn-panel">
      <div className="dn-panel__clock">
        <svg viewBox="0 0 100 100" width="72" height="72">
          <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="3"/>
          <path d="M 50 18 A 32 32 0 0 1 82 50" fill="none" stroke="rgba(251,191,36,.5)" strokeWidth="3" strokeLinecap="round"/>
          <path d="M 82 50 A 32 32 0 0 1 18 50 A 32 32 0 0 1 50 18" fill="none" stroke="rgba(99,102,241,.4)" strokeWidth="3" strokeLinecap="round"/>
          <circle cx={sx} cy={sy} r="5" fill={isNight?'#818cf8':'#fbbf24'} style={{filter:isNight?'drop-shadow(0 0 4px #818cf8)':'drop-shadow(0 0 6px #fbbf24)'}}/>
          <text x="50" y="53" textAnchor="middle" fill="rgba(255,255,255,.8)" fontSize="9" fontFamily="Nunito,sans-serif" fontWeight="700">{timeStr}</text>
        </svg>
      </div>
      <div className="dn-panel__btns">
        <button className={`dn-btn${!isNight&&!autoMode?' dn-btn--active':''}`} onClick={onDay} title="Day">
          <span>&#9728;</span>
        </button>
        <button className={`dn-btn${autoMode?' dn-btn--active dn-btn--auto':''}`} onClick={onAuto} title="Auto">
          <span>&#8635;</span>
        </button>
        <button className={`dn-btn${isNight&&!autoMode?' dn-btn--active':''}`} onClick={onNight} title="Night">
          <span>&#9790;</span>
        </button>
      </div>
      <span className="dn-panel__label">{autoMode?'AUTO':isNight?'NIGHT':'DAY'}</span>
    </div>
  )
}
