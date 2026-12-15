import { Route, Routes } from 'react-router-dom'
import Estimate from './pages/Estimate.jsx'
import Home from './pages/Home.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Services from './pages/Services.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/estimate" element={<Estimate />} />
    </Routes>
  )
}

export default App
