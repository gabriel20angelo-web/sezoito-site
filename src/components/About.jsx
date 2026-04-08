import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import mainVideo from '../assets/main2_web.mp4'
import './About.css'

const sections = [
  {
    title: 'QUEM SOMOS',
    content: 'Sezoito e uma marca que transcende o comum. Nascida da cultura urbana e da arte digital, representamos a nova geracao que nao aceita limites.',
  },
  {
    title: 'VISAO',
    content: 'Criar experiencias visuais e culturais que conectam pessoas atraves da autenticidade. Cada peca, cada projeto, cada momento e uma declaracao.',
  },
  {
    title: 'MANIFESTO',
    content: 'Nao seguimos tendencias - nos as criamos. Sezoito e mais do que um nome. E um movimento. E a energia de quem faz acontecer sem pedir permissao.',
  },
]

export default function About() {
  const [activeSection, setActiveSection] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveSection(s => Math.max(0, s - 1))
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveSection(s => Math.min(sections.length - 1, s + 1))
      } else if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault()
        navigate('/')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  return (
    <div className="page about-page">
      <video className="video-bg" autoPlay muted loop playsInline>
        <source src={mainVideo} type="video/mp4" />
      </video>

      <div className="about-header">
        <motion.button
          className="back-btn"
          onClick={() => navigate('/')}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ x: -5 }}
        >
          &larr; BACK
        </motion.button>
        <motion.h2
          className="page-title"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          ABOUT
        </motion.h2>
      </div>

      <div className="about-content">
        <div className="about-bars">
          {sections.map((section, i) => {
            const isActive = i === activeSection
            return (
              <motion.div
                key={section.title}
                className={`about-bar ${isActive ? 'active' : ''}`}
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                onClick={() => setActiveSection(i)}
              >
                <div className="bar-header">
                  <span className="bar-index">0{i + 1}</span>
                  <span className="bar-title">{section.title}</span>
                </div>
                {isActive && (
                  <motion.div
                    className="bar-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <p>{section.content}</p>
                  </motion.div>
                )}
                <div className="bar-underline" />
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="about-visual"
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ clipPath: 'circle(70% at 50% 50%)' }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="visual-grid">
            <div className="grid-cell" />
            <div className="grid-cell" />
            <div className="grid-cell" />
            <div className="grid-cell" />
          </div>
          <div className="visual-text">
            <span>18</span>
          </div>
        </motion.div>
      </div>

      <motion.p
        className="about-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.2 }}
      >
        ESC TO GO BACK &bull; ARROW KEYS TO NAVIGATE
      </motion.p>
    </div>
  )
}
