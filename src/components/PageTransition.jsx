import { motion } from 'framer-motion'

const overlayVariants = {
  initial: { scaleX: 1 },
  animate: { scaleX: 0, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } },
  exit: { scaleX: 1, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
}

export default function PageTransition({ children }) {
  return (
    <>
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: '#ff1744',
          transformOrigin: 'right',
          zIndex: 1000,
        }}
        variants={overlayVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      />
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: '#000',
          transformOrigin: 'right',
          zIndex: 999,
        }}
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.1 } }}
        exit={{ scaleX: 1, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.4, delay: 0.4 } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
      >
        {children}
      </motion.div>
    </>
  )
}
