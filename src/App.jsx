import { Routes, Route } from 'react-router-dom'
import Imc from './pages/Imc.jsx'
import Area from './pages/AreaTrapezio.jsx'
import { Link } from 'react-router-dom'

export default function App() {
  
  return (
    <div>
      <h1>Página Inicial</h1>


    <Link to="/imc">IMC</Link>
    <br></br>
    <Link to="/area">Área do Trapézio</Link>

      <Routes>
        <Route path="/imc" element={<Imc />} />
        <Route path="/area" element={<Area />} />
      </Routes>
    </div>
  )
}