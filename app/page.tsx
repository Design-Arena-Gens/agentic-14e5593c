'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const scenes = [
  {
    id: 1,
    title: '|| श्री गणेशाय नमः ||',
    subtitle: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।',
    subtitle2: 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा।',
    gradient: 'from-amber-900 via-orange-800 to-red-900'
  },
  {
    id: 2,
    title: 'Wedding Invitation',
    subtitle: 'Mr. Bharatbhai Patel and Mrs. Bhavanaben Patel',
    subtitle2: 'cordially invite you to the wedding of their beloved daughter',
    gradient: 'from-rose-900 via-pink-800 to-purple-900'
  },
  {
    id: 3,
    title: 'Save the Date!',
    subtitle: 'Dhruva Patel',
    subtitle2: 'weds',
    subtitle3: 'Prakhar Patel',
    gradient: 'from-purple-900 via-pink-800 to-rose-900'
  },
  {
    id: 4,
    title: 'Vibrant Haldi Ceremony',
    subtitle: 'Saturday, 29th November 2025',
    gradient: 'from-yellow-700 via-amber-800 to-orange-900'
  },
  {
    id: 5,
    title: 'The Wedding Ceremony',
    subtitle: 'Sunday, 30th November 2025',
    gradient: 'from-red-900 via-rose-800 to-pink-900'
  },
  {
    id: 6,
    title: 'Venue',
    subtitle: 'Nr. Shyam vihar society',
    subtitle2: 'Sander Dabhadi Road',
    subtitle3: 'Sander, Patan',
    gradient: 'from-emerald-900 via-teal-800 to-cyan-900'
  },
  {
    id: 7,
    title: 'With Best Compliments',
    subtitle: 'We Await Your Presence!',
    gradient: 'from-indigo-900 via-purple-800 to-pink-900'
  }
]

export default function Home() {
  const [currentScene, setCurrentScene] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [windowSize, setWindowSize] = useState({ width: 1920, height: 1080 })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })

      const handleResize = () => {
        setWindowSize({ width: window.innerWidth, height: window.innerHeight })
      }

      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    if (!isPlaying) return

    const timer = setInterval(() => {
      setCurrentScene((prev) => {
        if (prev < scenes.length - 1) {
          return prev + 1
        } else {
          setIsPlaying(false)
          return prev
        }
      })
    }, 5000)

    return () => clearInterval(timer)
  }, [isPlaying])

  const startVideo = () => {
    setCurrentScene(0)
    setIsPlaying(true)
  }

  const scene = scenes[currentScene]

  return (
    <main className="relative w-full h-screen overflow-hidden">
      {!isPlaying && currentScene === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-800 to-rose-900 z-50">
          <motion.button
            onClick={startVideo}
            className="px-12 py-6 bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-full text-white text-2xl font-cinzel font-semibold hover:bg-white/20 transition-all duration-300 shadow-2xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Invitation
          </motion.button>
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={scene.id}
          className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br ${scene.gradient}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.2 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        >
          {/* Animated particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full"
                initial={{
                  x: Math.random() * windowSize.width,
                  y: -20,
                }}
                animate={{
                  y: windowSize.height + 20,
                  x: Math.random() * windowSize.width,
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            ))}
          </div>

          {/* Content */}
          <div className="relative z-10 text-center px-8 max-w-5xl">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              {scene.id === 1 && (
                <motion.div
                  className="text-6xl md:text-8xl mb-8"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🕉️
                </motion.div>
              )}

              <h1 className="text-4xl md:text-7xl font-cinzel font-bold text-white mb-6 tracking-wide drop-shadow-2xl">
                {scene.title}
              </h1>

              {scene.subtitle && (
                <p className="text-xl md:text-3xl font-cormorant text-white/90 mb-4 drop-shadow-lg">
                  {scene.subtitle}
                </p>
              )}

              {scene.subtitle2 && (
                <p className="text-xl md:text-3xl font-cormorant text-white/90 mb-4 drop-shadow-lg">
                  {scene.subtitle2}
                </p>
              )}

              {scene.subtitle3 && (
                <p className="text-xl md:text-3xl font-cormorant text-white/90 mb-4 drop-shadow-lg">
                  {scene.subtitle3}
                </p>
              )}

              {scene.id === 3 && (
                <motion.div
                  className="text-6xl mt-8"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  💑
                </motion.div>
              )}

              {scene.id === 4 && (
                <motion.div
                  className="text-6xl mt-8"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  🌼
                </motion.div>
              )}

              {scene.id === 5 && (
                <motion.div
                  className="text-6xl mt-8"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  💍
                </motion.div>
              )}

              {scene.id === 6 && (
                <motion.div
                  className="text-6xl mt-8"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  📍
                </motion.div>
              )}

              {scene.id === 7 && (
                <motion.div
                  className="text-6xl mt-8"
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🙏
                </motion.div>
              )}
            </motion.div>

            {/* Ornamental borders */}
            <motion.div
              className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-white/30"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 border-t-4 border-r-4 border-white/30"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-32 h-32 border-b-4 border-l-4 border-white/30"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-white/30"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            />
          </div>

          {/* Progress bar */}
          {isPlaying && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-64 h-2 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white/80"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 5, ease: 'linear' }}
              />
            </div>
          )}

          {/* Scene indicator */}
          {isPlaying && (
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-white/60 text-sm font-cinzel">
              {currentScene + 1} / {scenes.length}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Replay button */}
      {!isPlaying && currentScene > 0 && (
        <motion.button
          onClick={startVideo}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 px-8 py-3 bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-full text-white text-lg font-cinzel hover:bg-white/20 transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Replay
        </motion.button>
      )}

      <style jsx global>{`
        .font-cinzel {
          font-family: 'Cinzel', serif;
        }
        .font-cormorant {
          font-family: 'Cormorant Garamond', serif;
        }
      `}</style>
    </main>
  )
}
