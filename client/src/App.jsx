import { BrowserRouter as Router, Route, Routes, BrowserRouter, Link } from 'react-router-dom'

import Register from './pages/Register'
import Login from './pages/Login'
import Profile from './pages/Profile'

import './App.css'

function App() {

  return (
    <>
    <BrowserRouter>
      <nav className="top-nav container">
        <Link to="/">Register</Link>
        <span style={{opacity:0.35}}>•</span>
        <Link to="/login">Login</Link>
        <span style={{opacity:0.35}}>•</span>
        <Link to="/profile">Profile</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
