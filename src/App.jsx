import './App.css'
import Header  from './Components/Header'
import Home from './Pages/Home'
import OpeningLibrary from './Pages/OpeningLibrary'
import ChessExplorer from './Pages/ChessExplorer'
import About from './Pages/About'
import {Routes, Route} from 'react-router-dom'

function App() {
  
  return (
  <>  
    <Header />

    <Routes>
      <Route path="/Interactive-Chess-Opening" element={<Home />} />
      <Route path="/openings" element={<OpeningLibrary />} />
      <Route path="/explorer" element={<ChessExplorer />} />
      <Route path="/about" element={<About />} />
    </Routes>
  </>  
  )
}

export default App
