import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Sumadora from './pages/Sumadora'
import Traductor from './pages/Traductor'
import Multiplicar from './pages/Multiplicar'
import Experiencia from './pages/Experiencia'

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to='/'>Inicio</NavLink>
        <NavLink to='/sumadora'>Sumadora</NavLink>
        <NavLink to='/traductor'>Traductor</NavLink>
        <NavLink to='/multiplicar'>Multiplicar</NavLink>
        <NavLink to='/experiencia'>Experiencia</NavLink>
      </nav>
      <Routes>
        <Route path='/' element={<Inicio />} />
        <Route path='/sumadora' element={<Sumadora />} />
        <Route path='/traductor' element={<Traductor />} />
        <Route path='/multiplicar' element={<Multiplicar />} />
        <Route path='/experiencia' element={<Experiencia />} />
      </Routes>
    </BrowserRouter>
  )
}