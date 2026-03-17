import { useCallback, useState } from 'react'
import Landing from './pages/Landing'
import Portfolio from './pages/Portfolio'

function App() {
  const [entered, setEntered] = useState(false)

  const handleEnter = useCallback(() => {
    setEntered(true)
    window.scrollTo({ top: 0, left: 0 })
  }, [])

  return entered ? <Portfolio /> : <Landing onEnter={handleEnter} />
}

export default App
