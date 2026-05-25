import { useEffect, useRef, useState, useCallback } from 'react'
import { useMediaPipe } from '../hooks/useMediaPipe'
import { useAmbientFish } from '../hooks/useAmbientFish'
import { useDayNight } from '../hooks/useDayNight'
import WaterCanvas from './WaterCanvas'
import CoralReef from './CoralReef'
import Bubbles from './Bubbles'
import { ClownFish,BlueTang,AngelFish,PufferFish,Seahorse,Jellyfish,UserFishSVG } from './SVGFish'
import DayNightPanel from './DayNightPanel'
import './FishTank.css'

const FISH_CMPS = {clown:ClownFish,blue:BlueTang,angel:AngelFish,puffer:PufferFish,seahorse:Seahorse,jellyfish:Jellyfish}

function AmbientFish({fish}) {
  const Cmp = FISH_CMPS[fish.type]||ClownFish
  return (
    <div style={{position:'absolute',left:fish.x,top:fish.y,transform:'translate(-50%,-50%)',pointerEvents:'none',zIndex:4,filter:'drop-shadow(0 4px 12px rgba(0,0,0,.3))'}}>
      <Cmp size={fish.size} flipX={fish.vx<0}/>
    </div>
  )
}

function TrackingOverlay({ready,error,onSkip}) {
  if (ready) return null
  return (
    <div className="tracking-status">
      {error ? (
        <>
          <div className="ts-icon">&#128247;</div>
          <p className="ts-msg">Camera not available</p>
          <p className="ts-sub">{error}</p>
          <button className="ts-btn" onClick={onSkip}>Play with Mouse / Touch</button>
        </>
      ) : (
        <>
          <div className="ts-icon" style={{animation:'swim-idle 1.5s ease-in-out infinite'}}>&#128032;</div>
          <p className="ts-msg">Waking up the tank&hellip;</p>
          <p className="ts-sub">Allow camera access when prompted</p>
          <button className="ts-skip" onClick={onSkip}>Skip &mdash; use mouse/touch</button>
        </>
      )}
    </div>
  )
}

export default function FishTank({onExit}) {
  const tankRef = useRef(null)
  const [tankSize, setTankSize] = useState({w:800,h:600})
  const [mouseMode, setMouseMode] = useState(false)
  const [score, setScore] = useState(0)
  const [showScore, setShowScore] = useState(false)
  const userPosRef = useRef({x:.5,y:.5})
  const [userPos, setUserPos] = useState({x:.5,y:.5})
  const [userDir, setUserDir] = useState(1)
  const [userVel, setUserVel] = useState({vx:0,vy:0})
  const prevPosRef = useRef({x:.5,y:.5,dir:1})
  const {isNight,timeOfDay,autoMode,setManual,enableAuto,getPalette} = useDayNight(90000)
  const palette = getPalette()
  const {videoRef,canvasRef,tracking,ready:mpReady,error:mpError} = useMediaPipe({enabled:!mouseMode})
  const fish = useAmbientFish(10,tankSize.w,tankSize.h)

  useEffect(() => {
    const measure = () => { if(tankRef.current) setTankSize({w:tankRef.current.offsetWidth,h:tankRef.current.offsetHeight}) }
    measure()
    const ro = new ResizeObserver(measure); if(tankRef.current) ro.observe(tankRef.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!tracking.pose||mouseMode) return
    userPosRef.current = {x:tracking.pose.x,y:tracking.pose.y}
  }, [tracking.pose,mouseMode])

  useEffect(() => {
    let raf
    function loop() {
      const tgt=userPosRef.current, prev=prevPosRef.current
      const sx=prev.x+(tgt.x-prev.x)*.08, sy=prev.y+(tgt.y-prev.y)*.08
      const vx=sx-prev.x, vy=sy-prev.y
      prevPosRef.current={x:sx,y:sy,dir:vx<-.001?-1:vx>.001?1:prev.dir||1}
      setUserPos({x:sx,y:sy})
      setUserDir(prevPosRef.current.dir)
      setUserVel({vx:vx*100,vy:vy*100})
      raf=requestAnimationFrame(loop)
    }
    raf=requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const handlePointerMove = useCallback((e) => {
    if (!mouseMode&&mpReady) return
    const rect=tankRef.current?.getBoundingClientRect(); if(!rect) return
    const cx=e.touches?e.touches[0].clientX:e.clientX
    const cy=e.touches?e.touches[0].clientY:e.clientY
    userPosRef.current={x:(cx-rect.left)/rect.width,y:(cy-rect.top)/rect.height}
  },[mouseMode,mpReady])

  const handleCollect = useCallback(() => {
    setScore(s=>s+10); setShowScore(true); setTimeout(()=>setShowScore(false),1200)
  },[])

  useEffect(() => {
    const h=(e)=>{if(e.code==='Space')handleCollect()}
    window.addEventListener('keydown',h); return()=>window.removeEventListener('keydown',h)
  },[handleCollect])

  const ux=userPos.x*tankSize.w, uy=userPos.y*tankSize.h

  return (
    <div ref={tankRef} className="fish-tank" style={{background:palette.bg}}
      onMouseMove={handlePointerMove} onTouchMove={handlePointerMove} onClick={handleCollect}>
      <div className="tank-water-overlay" style={{background:isNight?'rgba(0,10,30,.35)':'rgba(10,40,80,.15)',transition:'background 3s ease'}}/>
      <WaterCanvas isNight={isNight}/>
      {fish.map(f=><AmbientFish key={f.id} fish={f}/>)}
      <div className="user-fish" style={{left:ux,top:uy}}>
        <UserFishSVG size={90} direction={userDir} speedX={userVel.vx} speedY={userVel.vy}/>
      </div>
      <Bubbles count={25}/>
      <CoralReef isNight={isNight}/>
      <div className={`camera-pip${mpReady&&!mouseMode?' camera-pip--active':''}`}>
        <video ref={videoRef} className="camera-pip__video" playsInline muted autoPlay/>
        <canvas ref={canvasRef} className="camera-pip__canvas"/>
        {mpReady&&!mouseMode&&<div className="camera-pip__label">Tracking</div>}
      </div>
      <DayNightPanel isNight={isNight} autoMode={autoMode} timeOfDay={timeOfDay}
        onDay={()=>setManual(false)} onNight={()=>setManual(true)} onAuto={enableAuto}/>
      <div className="tank-hud">
        <div className="tank-hud__score">&#128026; {score}</div>
        <div className="tank-hud__controls">
          <button className="hud-btn" onClick={()=>setMouseMode(m=>!m)}>
            {mouseMode?'Body Track':'Mouse Mode'}
          </button>
          <button className="hud-btn hud-btn--exit" onClick={onExit}>Exit</button>
        </div>
      </div>
      {showScore&&(
        <div className="score-popup"><span>&#128026;</span><span>+10</span></div>
      )}
      {!mouseMode&&<TrackingOverlay ready={mpReady} error={mpError} onSkip={()=>setMouseMode(true)}/>}
      <div className="tank-surface">
        <svg viewBox="0 0 1440 20" preserveAspectRatio="none" style={{width:'100%',height:'20px'}}>
          <path d="M0 10 Q180 2 360 10 Q540 18 720 10 Q900 2 1080 10 Q1260 18 1440 10 L1440 0 L0 0 Z"
            fill={isNight?'rgba(10,20,60,.6)':'rgba(56,189,248,.25)'} style={{transition:'fill 3s ease'}}/>
        </svg>
      </div>
    </div>
  )
}
