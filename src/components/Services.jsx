import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { RiToothLine } from 'react-icons/ri'
import { GiTooth } from 'react-icons/gi'
import { FaTooth } from 'react-icons/fa'
import { MdChildCare, MdLocalHospital } from 'react-icons/md'
import { BsStars } from 'react-icons/bs'
import { FiArrowRight } from 'react-icons/fi'

const services = [
  {
    icon: <RiToothLine />,
    title: 'Dental Implants',
    desc: 'Permanent tooth replacement that looks, feels, and functions like your natural teeth — restoring your smile for life.',
    tag: 'Most Popular',
    color: 'from-primary/10 to-cyan-50',
    iconColor: 'text-primary',
    iconBg: 'bg-primary/10',
  },
  {
    icon: <GiTooth />,
    title: 'Orthodontics',
    desc: 'Invisible aligners and modern braces expertly designed to straighten your teeth with minimal disruption to your lifestyle.',
    tag: 'Trending',
    color: 'from-violet-50 to-purple-50/40',
    iconColor: 'text-violet-600',
    iconBg: 'bg-violet-100',
  },
  {
    icon: <BsStars />,
    title: 'Hollywood Smile',
    desc: 'Transform your smile with ultra-thin porcelain veneers crafted to perfection. A celebrity smile, delivered to you.',
    tag: 'Premium',
    color: 'from-amber-50 to-yellow-50/40',
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-100',
  },
  {
    icon: <FaTooth />,
    title: 'Teeth Whitening',
    desc: 'Professional-grade whitening that safely removes stubborn stains, brightening your smile by up to 10 shades.',
    tag: '1-Hour Results',
    color: 'from-sky-50 to-blue-50/40',
    iconColor: 'text-sky-600',
    iconBg: 'bg-sky-100',
  },
  {
    icon: <MdLocalHospital />,
    title: 'Root Canal Treatment',
    desc: 'Pain-free root canal therapy using rotary instruments and advanced imaging. Save your natural tooth, end the pain.',
    tag: 'Pain-Free',
    color: 'from-rose-50 to-pink-50/40',
    iconColor: 'text-rose-600',
    iconBg: 'bg-rose-100',
  },
  {
    icon: <MdChildCare />,
    title: 'Pediatric Dentistry',
    desc: 'A warm, child-friendly environment designed to make dental visits a positive experience for your little ones.',
    tag: 'Family Care',
    color: 'from-emerald-50 to-green-50/40',
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-100',
  },
]

function ServiceCard({ service, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.55, ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`group relative rounded-3xl p-7 bg-gradient-to-br ${service.color} border border-white/80 card-shadow hover:card-shadow-hover transition-shadow duration-300 cursor-pointer overflow-hidden`}
    >
      {/* Tag */}
      <div className="inline-flex items-center bg-white/80 text-slate-600 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full mb-5">
        {service.tag}
      </div>

      {/* Icon */}
      <motion.div
        whileHover={{ scale: 1.12 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className={`w-14 h-14 rounded-2xl ${service.iconBg} ${service.iconColor} flex items-center justify-center text-2xl mb-5 shadow-sm`}
      >
        {service.icon}
      </motion.div>

      <h3 className="font-display text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-6">{service.desc}</p>

      <div className="flex items-center text-primary text-sm font-semibold group-hover:gap-2 gap-1 transition-all duration-200">
        Learn More
        <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
      </div>

      {/* Decorative corner */}
      <div className="absolute bottom-0 right-0 w-20 h-20 rounded-tl-[60px] bg-white/25 pointer-events-none" />
    </motion.div>
  )
}

export default function Services() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-60px' })

  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 bg-primary/8 rounded-full">
            Our Treatments
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-5">
            World-Class{' '}
            <span className="text-gradient">Dental Services</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            From cosmetic enhancements to restorative care, our specialists deliver exceptional results using the most advanced techniques available.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            Book a Free Consultation
          </button>
        </motion.div>
      </div>
    </section>
  )
}
