import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaStar } from 'react-icons/fa'
import { FiCalendar, FiArrowRight } from 'react-icons/fi'

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

function StatCard({ icon, value, suffix, label, delay, animStart }) {
  const count = useCountUp(value, 1800, animStart)
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
      className="bg-white rounded-2xl px-5 py-4 card-shadow flex items-center gap-3.5 min-w-[170px]"
    >
      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-xl flex-shrink-0">
        {icon}
      </div>
      <div>
        <div className="text-2xl font-display font-bold text-primary-dark leading-tight">
          {count}{suffix}
        </div>
        <div className="text-xs text-slate-500 font-medium mt-0.5">{label}</div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const [statsVisible, setStatsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setStatsVisible(true), 800)
    return () => clearTimeout(timer)
  }, [])

  const handleScroll = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen bg-hero-gradient overflow-hidden flex items-center">
      {/* Decorative blobs */}
      <div className="absolute top-[-80px] right-[-80px] w-[500px] h-[500px] rounded-full bg-primary/6 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-60px] left-[-60px] w-[380px] h-[380px] rounded-full bg-accent/8 blur-3xl pointer-events-none" />

      {/* Floating dental decorative dots */}
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-32 left-[8%] w-4 h-4 rounded-full bg-primary/20 hidden lg:block"
      />
      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-56 right-[12%] w-3 h-3 rounded-full bg-accent/40 hidden lg:block"
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-40 left-[18%] w-5 h-5 rounded-full bg-primary/15 hidden lg:block"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left: Content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-4 py-2 rounded-full mb-6 border border-primary/20"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Saudi Arabia's Premier Dental Clinic
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.65 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-dark leading-[1.12] mb-6"
            >
              Your Perfect{' '}
              <span className="text-gradient">Smile</span>{' '}
              Starts Here
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.55 }}
              className="text-slate-600 text-lg leading-relaxed mb-8 max-w-lg"
            >
              World-class dental care delivered with precision and compassion. Our specialists combine cutting-edge technology with a gentle touch to give you the smile you deserve.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <button
                onClick={() => handleScroll('#appointment')}
                className="group flex items-center gap-2.5 bg-primary hover:bg-primary-dark text-white font-semibold px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <FiCalendar />
                Book Appointment
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="https://wa.me/966501234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5c] text-white font-semibold px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <FaWhatsapp className="text-xl" />
                WhatsApp Us
              </a>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap gap-3"
            >
              <StatCard
                icon={<span className="text-lg">🏆</span>}
                value={15}
                suffix="+"
                label="Years Experience"
                delay={0.6}
                animStart={statsVisible}
              />
              <StatCard
                icon={<span className="text-lg">😊</span>}
                value={5000}
                suffix="+"
                label="Happy Patients"
                delay={0.72}
                animStart={statsVisible}
              />
              <StatCard
                icon={<FaStar className="text-accent" />}
                value={49}
                suffix=""
                label="Google Rating"
                delay={0.84}
                animStart={statsVisible}
              />
            </motion.div>
          </div>

          {/* Right: Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Main image container */}
            <div className="relative">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                <div className="w-72 h-80 sm:w-96 sm:h-[440px] lg:w-[420px] lg:h-[520px] rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-primary-dark/30 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=840&q=80"
                    alt="Professional dentist at Al Saleh Smiles dental clinic"
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/30 via-transparent to-transparent" />
                </div>

                {/* Floating badge: Award */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -left-8 top-10 bg-white rounded-2xl px-4 py-3 card-shadow hidden sm:flex items-center gap-2.5"
                >
                  <div className="w-9 h-9 bg-accent/15 rounded-xl flex items-center justify-center">
                    <span className="text-lg">🥇</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Top Rated Clinic</p>
                    <p className="text-[10px] text-slate-400">Eastern Province 2024</p>
                  </div>
                </motion.div>

                {/* Floating badge: Safety */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
                  className="absolute -right-8 bottom-16 bg-white rounded-2xl px-4 py-3 card-shadow hidden sm:flex items-center gap-2.5"
                >
                  <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-lg">🦷</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Painless Treatments</p>
                    <p className="text-[10px] text-slate-400">Latest Technology</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Decorative ring behind image */}
              <div className="absolute -inset-4 rounded-3xl border-2 border-primary/12 -z-10" />
              <div className="absolute -inset-8 rounded-3xl border border-primary/6 -z-10" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1440 64" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0 32C240 0 480 64 720 32C960 0 1200 64 1440 32V64H0V32Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
