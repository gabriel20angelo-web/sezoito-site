import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import mainVideo from '../assets/main3_web.mp4'
import './Contact.css'

const links = [
  { label: 'INSTAGRAM', url: '#', icon: 'IG' },
  { label: 'TIKTOK', url: '#', icon: 'TK' },
  { label: 'YOUTUBE', url: '#', icon: 'YT' },
  { label: 'EMAIL', url: '#', icon: '@' },
]

export default function Contact() {
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault()
        navigate('/')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  return (
    <div className="page contact-page">
      <video className="video-bg" autoPlay muted loop playsInline>
        <source src={mainVideo} type="video/mp4" />
      </video>

      <div className="contact-header">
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
          CONTACT
        </motion.h2>
      </div>

      <div className="contact-content">
        <motion.div
          className="contact-cta"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
        >
          <h3>CONECTE-SE</h3>
          <p>Faca parte do movimento. Acompanhe, colabore, crie junto.</p>
        </motion.div>

        <div className="contact-links">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.url}
              className="contact-link"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1, ease: [0.76, 0, 0.24, 1] }}
              whileHover={{ x: 10 }}
            >
              <span className="link-icon">{link.icon}</span>
              <span className="link-label">{link.label}</span>
              <span className="link-arrow">&rarr;</span>
            </motion.a>
          ))}
        </div>
      </div>

      <motion.div
        className="contact-big-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.04 }}
        transition={{ duration: 1.5, delay: 0.8 }}
      >
        SEZOITO
      </motion.div>

      <motion.p
        className="contact-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.2 }}
      >
        ESC TO GO BACK
      </motion.p>
    </div>
  )
}
