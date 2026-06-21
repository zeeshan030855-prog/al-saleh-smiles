import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FiAward, FiMonitor, FiHeart, FiDollarSign,
  FiClock, FiUser
} from 'react-icons/fi'
import { BsCheckCircleFill } from 'react-icons/bs'

const reasons = [
  {
    icon: <FiAward />,
    title: 'Experienced Specialists',
    desc: 'Our team of board-certified dental specialists brings 15+ years of combined expertise across every dental discipline.',
  },
  {
    icon: <FiMonitor />,
    title: 'Advanced Technology',
    desc: '3D imaging, laser dentistry, and digital impressions ensure precision, faster recovery, and superior outcomes.',
  },
  {
    icon: <FiHeart />,
    title: 'Comfortable Environment',
    desc: 'Our clinic is designed for calm — soft lighting, noise-cancelling headphones, and a spa-like atmosphere ease any anxiety.',
  },
  {
    icon: <FiDollarSign />,
    title: 'Affordable Treatment Plans',
    desc: 'Transparent pricing, flexible installment plans, and full insurance coordination — premium care that fits your budget.',
  },
  {
    icon: <FiClock />,
    title: 'Emergency Appointments',
    desc: 'Dental emergencies don't wait. We guarantee same-day appointments for urgent cases, 7 days a week.',
  },
  {
    icon: <FiUser />,
    title: 'Personalized Care',
    desc: 'Every smile is unique. We build fully customized treatment plans tailored to your dental health, goals, and lifestyle.',
  },
]

function FeatureItem({ reason, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex gap-4 group"
    >
      <div className="flex-shrink-0 mt-1">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-lg group-hover:bg-primary group-hover:text-white transition-all duration-300"
        >
          {reason.icon}
        </motion.div>
      </div>
      <div>
        <h3 className="font-display font-bold text-lg text-slate-800 mb-1.5 flex items-center gap-2">
          {reason.title}
          <BsCheckCircleFill className="text-primary text-sm opacity-0 group-hover:opacity-100 transition-opacity" />
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed">{reason.desc}</p>
      </div>
    </motion.div>
  )
}

export default function WhyChooseUs() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-60px' })

  return (
    <section className="section-padding bg-gradient-to-br from-slate-50 to-cyan-50/40 relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-accent/6 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1609207925932-33a7a2a3f96b?w=800&q=80"
                alt="Modern dental clinic interior at Al Saleh Smiles"
                className="w-full h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 via-transparent to-transparent" />

              {/* Floating stat */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-8 left-8 bg-white rounded-2xl px-5 py-4 card-shadow max-w-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
                    🏆
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-sm">JCI Accredited Clinic</p>
                    <p className="text-xs text-slate-400">International Quality Standards</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl border-2 border-primary/15 -z-10" />
          </motion.div>

          {/* Right: Features */}
          <div>
            <motion.div
              ref={titleRef}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55 }}
              className="mb-12"
            >
              <span className="inline-block text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 bg-primary/8 rounded-full">
                Why Al Saleh Smiles
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-5 leading-snug">
                A Standard of Care{' '}
                <span className="text-gradient">Unlike Any Other</span>
              </h2>
              <p className="text-slate-500 text-base leading-relaxed">
                We combine clinical excellence with genuine warmth, because great dental care should never feel clinical.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.map((reason, i) => (
                <FeatureItem key={reason.title} reason={reason} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
