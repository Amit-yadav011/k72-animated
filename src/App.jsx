
import Home from './pages/Home'
import Projects from './pages/Projects'
import Agence from './pages/Agence'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navigation/Navbar'
import Fullscreennav from './components/Navigation/Fullscreennav'
const App = () => {
  return (
    <div>
      <Fullscreennav/>
      <Navbar />
      <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/projects' element={<Projects />} />
      <Route path='/agence' element={<Agence />} />
      </Routes>
    </div>
  )
}

export default App
