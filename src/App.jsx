import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import AI from './pages/AI/AI'
import Academics from './pages/Academics/Academics'
import Placements from './pages/Placements/Placements'
import Competition from './pages/Competition/Competition'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ai" element={<AI />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/competition" element={<Competition />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  )
}

export default App
