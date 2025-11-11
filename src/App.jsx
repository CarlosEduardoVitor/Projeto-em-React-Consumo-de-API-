import { useState } from 'react'

import Routes from './routes'
import GlobalStyle from './Styles/global.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <GlobalStyle/>
     <Routes/>
    </>
  )
}

export default App
