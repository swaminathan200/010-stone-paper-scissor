import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import STONE from './componens/STONE'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <STONE/>
    </>
  )
}

export default App
