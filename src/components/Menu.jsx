import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import mainVideo from '../assets/mainn_web.mp4'
import './Menu.css'

const menuItems = [
  { label: 'ABOUT', path: '/about', skew: '-3deg' },
  { label: 'GALLERY', path: '/gallery', skew: '2deg' },
  { label: 'CONTACT', path: '/contact', skew: '-1.5deg' },
]

export default function Menu() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [animKey, setAnimKey] = useState(0)
  const navigate = useNavigate()

  const handleSelect = useCallback((index) => {
    setActiveIndex(index)
    setAnimKey(k => k + 1)
  }, [])

  const handleConfirm = useCallback(() => {
    navigate(menuItems[activeIndex].path)
  }, [activeIndex, navigate])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        handleSelect(Math.max(0, activeIndex - 1))
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        handleSelect(Math.min(menuItems.length - 1, activeIndex + 1))
      } else if (e.key === 'Enter') {
        handleConfirm()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, handleSelect, handleConfirm])

  return (
    <div className="page menu-page">
      <video className="video-bg" autoPlay muted loop playsInline>
        <source src={mainVideo} type="video/mp4" />
      </video>

      <div className="menu-container">
        <motion.div
          className="menu-title"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <h1>SEZOITO</h1>
          <div className="title-line" />
        </motion.div>

        <nav className="menu-nav">
          {menuItems.map((item, i) => {
            const isActive = i === activeIndex
            const distance = Math.abs(i - activeIndex)
            return (
              <motion.div
                key={item.label}
                className={`menu-item ${isActive ? 'active' : ''}`}
                style={{
                  transform: `skewY(${item.skew})`,
                  opacity: 1 - distance * 0.2,
                }}
                initial={{ x: -200, opacity: 0 }}
                animate={{ x: 0, opacity: 1 - distance * 0.2 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: [0.76, 0, 0.24, 1] }}
                onMouseEnter={() => handleSelect(i)}
                onClick={handleConfirm}
              >
                <div className="menu-item-bg" />
                <span className="menu-item-index">0{i + 1}</span>
                <span className="menu-item-label">{item.label}</span>
                {isActive && (
                  <motion.div
                    key={animKey}
                    className="menu-item-indicator"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
                  />
                )}
                {isActive && (
                  <motion.div
                    key={`shadow-${animKey}`}
                    className="menu-shadow"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.25 }}
                  />
                )}
              </motion.div>
            )
          })}
        </nav>

        <motion.p
          className="menu-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.2 }}
        >
          USE ARROW KEYS / MOUSE &bull; ENTER TO SELECT
        </motion.p>
      </div>

      <div className="menu-decoration">
        <div className="deco-line deco-1" />
        <div className="deco-line deco-2" />
        <div className="deco-circle" />
      </div>
    </div>
  )
}
