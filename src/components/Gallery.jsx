import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import video1 from '../assets/mainn_web.mp4'
import video2 from '../assets/main2_web.mp4'
import video3 from '../assets/main3_web.mp4'
import './Gallery.css'

const videos = [
  { src: video1, title: 'MAIN', tag: '001' },
  { src: video2, title: 'FLOW', tag: '002' },
  { src: video3, title: 'PULSE', tag: '003' },
]

export default function Gallery() {
  const [activeVideo, setActiveVideo] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault()
        if (activeVideo !== null) {
          setActiveVideo(null)
        } else {
          navigate('/')
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeVideo, navigate])

  return (
    <div className="page gallery-page">
      <div className="gallery-header">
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
          GALLERY
        </motion.h2>
      </div>

      {activeVideo !== null ? (
        <motion.div
          className="video-fullscreen"
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ clipPath: 'circle(100% at 50% 50%)' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            controls
            className="full-video"
          >
            <source src={videos[activeVideo].src} type="video/mp4" />
          </video>
          <button
            className="close-btn"
            onClick={() => setActiveVideo(null)}
          >
            CLOSE &times;
          </button>
        </motion.div>
      ) : (
        <div className="gallery-grid">
          {videos.map((video, i) => (
            <motion.div
              key={video.tag}
              className="gallery-card"
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.12, ease: [0.76, 0, 0.24, 1] }}
              onClick={() => setActiveVideo(i)}
              whileHover={{ scale: 1.02 }}
            >
              <div className="card-video-wrap">
                <video autoPlay muted loop playsInline>
                  <source src={video.src} type="video/mp4" />
                </video>
                <div className="card-overlay">
                  <span className="card-play">&#9654;</span>
                </div>
              </div>
              <div className="card-info">
                <span className="card-tag">{video.tag}</span>
                <span className="card-title">{video.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <motion.p
        className="gallery-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1 }}
      >
        CLICK TO EXPAND &bull; ESC TO GO BACK
      </motion.p>
    </div>
  )
}
