import { useState } from 'react'
import HomeScreen from './components/HomeScreen'
import FishTank from './components/FishTank'
export default function App() {
  const [screen, setScreen] = useState('home')
  return (
    <div style={{width:'100%',height:'100%',overflow:'hidden'}}>
      {screen === 'home'
        ? <HomeScreen onEnter={() => setScreen('game')} />
        : <FishTank onExit={() => setScreen('home')} />
      }
    </div>
  )
}
