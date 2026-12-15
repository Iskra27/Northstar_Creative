import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
    </Routes>
  )
}

export default App
