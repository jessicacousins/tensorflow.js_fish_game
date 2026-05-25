import { useEffect, useRef } from 'react'
export default function WaterCanvas({ isNight=false }) {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf, t=0
    const resize = () => { canvas.width=canvas.offsetWidth; canvas.height=canvas.offsetHeight }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(canvas)
    function draw() {
      const {width,height} = canvas
      ctx.clearRect(0,0,width,height)
      if (!isNight) {
        for (let r=0;r<8;r++) {
          const x1=(r/8)*width+Math.sin(t*.15+r*1.1)*55
          const g = ctx.createLinearGradient(x1,0,x1+30,height*.75)
          g.addColorStop(0,'rgba(56,189,248,.13)'); g.addColorStop(.4,'rgba(56,189,248,.06)'); g.addColorStop(1,'rgba(56,189,248,0)')
          ctx.beginPath(); ctx.moveTo(x1,0); ctx.lineTo(x1+80,height*.75); ctx.lineTo(x1+18,0); ctx.fillStyle=g; ctx.fill()
        }
        for (let i=0;i<14;i++) {
          const cx=(Math.sin(t*.25+i*1.8)*.45+.5)*width, cy=(Math.cos(t*.18+i*2.3)*.2+.18)*height
          const rx=70+Math.sin(t*.4+i)*35
          const g2 = ctx.createRadialGradient(cx,cy,0,cx,cy,rx)
          g2.addColorStop(0,'rgba(56,189,248,.14)'); g2.addColorStop(.5,'rgba(14,165,233,.07)'); g2.addColorStop(1,'rgba(0,0,0,0)')
          ctx.save(); ctx.translate(cx,cy); ctx.rotate(t*.08+i*.5); ctx.scale(1,.4)
          ctx.beginPath(); ctx.arc(0,0,rx,0,Math.PI*2); ctx.fillStyle=g2; ctx.fill(); ctx.restore()
        }
        for (let i=0;i<20;i++) {
          const sx=(Math.sin(t*.5+i*3.7)*.5+.5)*width, sy=(Math.cos(t*.4+i*2.1)*.3+.15)*height
          const a=(Math.sin(t*2+i)+1)*.5*.25
          ctx.beginPath(); ctx.arc(sx,sy,2,0,Math.PI*2); ctx.fillStyle=`rgba(255,255,255,${a})`; ctx.fill()
        }
      } else {
        for (let i=0;i<8;i++) {
          const cx=(Math.sin(t*.08+i*1.4)*.45+.5)*width, cy=(Math.cos(t*.06+i*2.2)*.3+.4)*height
          const r=50+Math.sin(t*.2+i)*30
          const hues=['rgba(80,200,255,','rgba(160,120,255,','rgba(80,255,180,']
          const h=hues[i%3]
          const g=ctx.createRadialGradient(cx,cy,0,cx,cy,r)
          g.addColorStop(0,`${h}.12)`); g.addColorStop(.5,`${h}.05)`); g.addColorStop(1,'rgba(0,0,0,0)')
          ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fillStyle=g; ctx.fill()
        }
        for (let i=0;i<25;i++) {
          const sx=((i*137.508)%1)*width, sy=((i*97.3)%1)*height*.25
          const a=(Math.sin(t*1.5+i*2.3)+1)*.5*.5
          ctx.beginPath(); ctx.arc(sx,sy,1.2,0,Math.PI*2); ctx.fillStyle=`rgba(220,240,255,${a})`; ctx.fill()
        }
      }
      t+=.006; raf=requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [isNight])
  return <canvas ref={canvasRef} style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none',zIndex:2}}/>
}
