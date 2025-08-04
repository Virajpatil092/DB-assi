import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Share from './pages/Share'
import Form from './pages/Form'

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/share/:id" element={<Share />} />
        <Route path="/form" element={<Form />} />
      </Routes>
    </Router>
  )
}

export default App
