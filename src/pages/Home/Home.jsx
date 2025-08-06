import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Brain, 
  BookOpen, 
  Briefcase, 
  Trophy, 
  Users, 
  Award, 
  Target, 
  Zap,
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import './Home.css'

const Home = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      description: 'Experience personalized learning with cutting-edge AI technology that adapts to your pace and style.',
      link: '/ai',
      color: '#667eea'
    },
    {
      icon: BookOpen,
      title: 'Academic Excellence',
      description: 'Comprehensive courses and study materials designed by experts to ensure academic success.',
      link: '/academics',
      color: '#764ba2'
    },
    {
      icon: Briefcase,
      title: 'Career Placements',
      description: 'Get placed in top companies with our dedicated placement assistance and interview preparation.',
      link: '/placements',
      color: '#f093fb'
    },
    {
      icon: Trophy,
      title: 'Competitions',
      description: 'Participate in coding contests and competitions to showcase your skills and win exciting prizes.',
      link: '/competition',
      color: '#f5576c'
    }
  ]

  const stats = [
    { number: '10,000+', label: 'Students Enrolled' },
    { number: '500+', label: 'Courses Available' },
    { number: '95%', label: 'Placement Rate' },
    { number: '50+', label: 'Partner Companies' }
  ]

  const benefits = [
    'Expert-designed curriculum',
    'Interactive learning experience',
    'Real-world project experience',
    'Industry mentorship',
    'Career guidance and support',
    'Flexible learning schedule'
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Transform Your Future with{' '}
                <span className="gradient-text">Smart Education</span>
              </h1>
              <p className="hero-description">
                Join thousands of students who are already advancing their careers with our
                comprehensive education platform featuring AI-powered learning, academic excellence,
                placement assistance, and competitive programming.
              </p>
              <div className="hero-buttons">
                <Link to="/academics" className="btn btn-primary">
                  Start Learning
                  <ArrowRight size={20} />
                </Link>
                <Link to="/ai" className="btn btn-secondary">
                  Explore AI Features
                </Link>
              </div>
            </div>

            <div className="floating-icons">
              <div className="floating-icon ai-icon" data-section="ai">
                <Link to="/ai">
                  <Brain size={32} />
                  <span>AI Learning</span>
                </Link>
              </div>
              <div className="floating-icon academics-icon" data-section="academics">
                <Link to="/academics">
                  <BookOpen size={32} />
                  <span>Academics</span>
                </Link>
              </div>
              <div className="floating-icon placements-icon" data-section="placements">
                <Link to="/placements">
                  <Briefcase size={32} />
                  <span>Placements</span>
                </Link>
              </div>
              <div className="floating-icon competition-icon" data-section="competition">
                <Link to="/competition">
                  <Trophy size={32} />
                  <span>Competition</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Everything You Need to Succeed</h2>
            <p>Discover our comprehensive suite of educational tools and resources</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Link 
                  key={index} 
                  to={feature.link} 
                  className="feature-card"
                  style={{ '--feature-color': feature.color }}
                >
                  <div className="feature-icon" style={{ color: feature.color }}>
                    <Icon size={48} />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                  <div className="feature-arrow">
                    <ArrowRight size={20} />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <div className="benefits-content">
            <div className="benefits-text">
              <h2>Why Choose EduPlatform?</h2>
              <p>
                We provide a comprehensive learning ecosystem that combines traditional 
                education with modern technology to ensure your success.
              </p>
              <ul className="benefits-list">
                {benefits.map((benefit, index) => (
                  <li key={index} className="benefit-item">
                    <CheckCircle size={20} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link to="/academics" className="btn btn-primary">
                Get Started Today
              </Link>
            </div>
            <div className="benefits-visual">
              <div className="benefit-card">
                <Users size={32} />
                <h4>Community Learning</h4>
                <p>Connect with peers and learn together</p>
              </div>
              <div className="benefit-card">
                <Award size={32} />
                <h4>Certified Courses</h4>
                <p>Get industry-recognized certifications</p>
              </div>
              <div className="benefit-card">
                <Target size={32} />
                <h4>Goal-Oriented</h4>
                <p>Achieve your career objectives</p>
              </div>
              <div className="benefit-card">
                <Zap size={32} />
                <h4>Fast-Track Learning</h4>
                <p>Accelerate your learning journey</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Learning Journey?</h2>
            <p>Join thousands of successful students and transform your career today.</p>
            <div className="cta-buttons">
              <Link to="/academics" className="btn btn-primary">
                Explore Courses
              </Link>
              <Link to="/placements" className="btn btn-secondary">
                View Placements
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
