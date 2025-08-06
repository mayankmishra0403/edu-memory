import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  GraduationCap, 
  Brain, 
  BookOpen, 
  Briefcase, 
  Trophy, 
  Menu, 
  X 
} from 'lucide-react'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home', icon: GraduationCap },
    { path: '/ai', label: 'AI', icon: Brain },
    { path: '/academics', label: 'Academics', icon: BookOpen },
    { path: '/placements', label: 'Placements', icon: Briefcase },
    { path: '/competition', label: 'Competition', icon: Trophy },
  ]

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <GraduationCap size={24} />
          </div>
          <span className="logo-text">EduPlatform</span>
        </Link>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon size={18} />
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <button className="menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}

export default Header
