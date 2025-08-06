import React, { useState } from 'react'
import { 
  Brain, 
  Cpu, 
  Database, 
  Eye, 
  MessageSquare, 
  Zap, 
  Code, 
  BarChart3,
  Play,
  BookOpen,
  Users,
  Award,
  ChevronRight,
  Star
} from 'lucide-react'
import './AI.css'

const AI = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const aiCourses = [
    {
      title: 'Machine Learning Fundamentals',
      description: 'Learn the basics of ML algorithms, data preprocessing, and model evaluation.',
      level: 'Beginner',
      duration: '8 weeks',
      rating: 4.8,
      students: 2500,
      icon: Brain
    },
    {
      title: 'Deep Learning with Neural Networks',
      description: 'Master deep learning concepts including CNNs, RNNs, and transformers.',
      level: 'Intermediate',
      duration: '12 weeks',
      rating: 4.9,
      students: 1800,
      icon: Cpu
    },
    {
      title: 'Natural Language Processing',
      description: 'Build chatbots, sentiment analysis, and language models.',
      level: 'Advanced',
      duration: '10 weeks',
      rating: 4.7,
      students: 1200,
      icon: MessageSquare
    },
    {
      title: 'Computer Vision',
      description: 'Image recognition, object detection, and visual AI applications.',
      level: 'Intermediate',
      duration: '10 weeks',
      rating: 4.8,
      students: 1500,
      icon: Eye
    }
  ]

  const aiTools = [
    {
      name: 'AI Code Assistant',
      description: 'Get intelligent code suggestions and debugging help',
      icon: Code,
      color: '#667eea'
    },
    {
      name: 'Smart Study Planner',
      description: 'Personalized learning paths based on your progress',
      icon: BarChart3,
      color: '#764ba2'
    },
    {
      name: 'Interactive Chatbot',
      description: '24/7 AI tutor for instant doubt resolution',
      icon: MessageSquare,
      color: '#f093fb'
    },
    {
      name: 'Performance Analytics',
      description: 'AI-powered insights into your learning patterns',
      icon: Zap,
      color: '#f5576c'
    }
  ]

  const features = [
    {
      title: 'Personalized Learning',
      description: 'AI adapts to your learning style and pace for optimal results.',
      icon: Brain
    },
    {
      title: 'Real-time Feedback',
      description: 'Get instant feedback on your code and assignments.',
      icon: Zap
    },
    {
      title: 'Smart Recommendations',
      description: 'Discover relevant courses and resources tailored to your goals.',
      icon: Database
    },
    {
      title: 'Progress Tracking',
      description: 'Monitor your learning journey with detailed analytics.',
      icon: BarChart3
    }
  ]

  const tabContent = {
    overview: (
      <div className="tab-content">
        <h3>AI-Powered Education Revolution</h3>
        <p>
          Experience the future of learning with our cutting-edge AI technology. 
          Our platform uses machine learning algorithms to create personalized 
          learning experiences that adapt to your unique needs and learning style.
        </p>
        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="feature-item">
                <div className="feature-icon">
                  <Icon size={24} />
                </div>
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    ),
    courses: (
      <div className="tab-content">
        <h3>AI & Machine Learning Courses</h3>
        <p>Master artificial intelligence with our comprehensive course catalog.</p>
        <div className="courses-grid">
          {aiCourses.map((course, index) => {
            const Icon = course.icon
            return (
              <div key={index} className="course-card">
                <div className="course-header">
                  <div className="course-icon">
                    <Icon size={32} />
                  </div>
                  <div className="course-level">{course.level}</div>
                </div>
                <h4>{course.title}</h4>
                <p>{course.description}</p>
                <div className="course-meta">
                  <div className="course-rating">
                    <Star size={16} fill="currentColor" />
                    <span>{course.rating}</span>
                  </div>
                  <div className="course-students">
                    <Users size={16} />
                    <span>{course.students}</span>
                  </div>
                  <div className="course-duration">
                    <BookOpen size={16} />
                    <span>{course.duration}</span>
                  </div>
                </div>
                <button className="course-btn">
                  <Play size={16} />
                  Start Learning
                </button>
              </div>
            )
          })}
        </div>
      </div>
    ),
    tools: (
      <div className="tab-content">
        <h3>AI-Powered Learning Tools</h3>
        <p>Enhance your learning experience with our intelligent tools and assistants.</p>
        <div className="tools-grid">
          {aiTools.map((tool, index) => (
            <div key={index} className="tool-card" style={{ '--tool-color': tool.color }}>
              <div className="tool-icon" style={{ color: tool.color }}>
                <tool.icon size={40} />
              </div>
              <h4>{tool.name}</h4>
              <p>{tool.description}</p>
              <button className="tool-btn">
                Try Now
                <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="ai-page">
      {/* Hero Section */}
      <section className="ai-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>
                Learn with <span className="gradient-text">Artificial Intelligence</span>
              </h1>
              <p>
                Harness the power of AI to accelerate your learning journey. 
                Our intelligent platform provides personalized education, 
                smart recommendations, and adaptive learning paths.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-primary">
                  <Brain size={20} />
                  Start AI Learning
                </button>
                <button className="btn btn-secondary">
                  <Play size={20} />
                  Watch Demo
                </button>
              </div>
            </div>
            <div className="hero-visual">
              <div className="ai-brain">
                <Brain size={120} />
                <div className="brain-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="ai-content">
        <div className="container">
          <div className="tabs-container">
            <div className="tabs-nav">
              <button 
                className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                <Brain size={20} />
                Overview
              </button>
              <button 
                className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
                onClick={() => setActiveTab('courses')}
              >
                <BookOpen size={20} />
                Courses
              </button>
              <button 
                className={`tab-btn ${activeTab === 'tools' ? 'active' : ''}`}
                onClick={() => setActiveTab('tools')}
              >
                <Zap size={20} />
                AI Tools
              </button>
            </div>
            <div className="tabs-content">
              {tabContent[activeTab]}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="ai-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Experience AI-Powered Learning?</h2>
            <p>Join thousands of students who are already learning smarter with AI.</p>
            <button className="btn btn-primary">
              <Award size={20} />
              Get Started Today
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AI
