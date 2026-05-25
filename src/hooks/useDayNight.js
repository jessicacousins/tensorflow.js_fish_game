import { useState, useEffect, useRef } from 'react'
export function useDayNight(cycleDuration=90000) {
  const [timeOfDay, setTimeOfDay] = useState(0.25)
  const [autoMode, setAutoMode] = useState(true)
  const [manualNight, setManualNight] = useState(false)
  const startRef = useRef(Date.now()-cycleDuration*0.25)
  useEffect(() => {
    if (!autoMode) return
    const id = setInterval(() => {
      const elapsed = (Date.now()-startRef.current) % cycleDuration
      setTimeOfDay(elapsed/cycleDuration)
    }, 500)
    return () => clearInterval(id)
  }, [autoMode, cycleDuration])
  const isNight = autoMode ? (timeOfDay>.5 && timeOfDay<.95) : manualNight
  function setManual(night) { setAutoMode(false); setManualNight(night) }
  function enableAuto() { setAutoMode(true); startRef.current=Date.now() }
  function getPalette() {
    if (!autoMode) return manualNight ? nightPal : dayPal
    if (timeOfDay<.15||timeOfDay>.9) return dawnPal
    if (timeOfDay<.5) return dayPal
    return nightPal
  }
  return { isNight, timeOfDay, autoMode, setManual, enableAuto, getPalette }
}
const dayPal = { bg:'linear-gradient(180deg,#0d2a4a 0%,#1a4a7a 35%,#1e6fa8 65%,#1b8a9e 100%)' }
const nightPal = { bg:'linear-gradient(180deg,#030810 0%,#060f1e 30%,#0a1a2e 65%,#0d2a3e 100%)' }
const dawnPal = { bg:'linear-gradient(180deg,#1a0a05 0%,#3d1a0a 20%,#8b3a0f 40%,#1a4a7a 70%,#1e6fa8 100%)' }
