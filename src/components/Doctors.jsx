import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaLinkedin, FaStethoscope } from 'react-icons/fa'
import { FiStar } from 'react-icons/fi'

const doctors = [
  {
    name: 'Dr. Ahmed Al Saleh',
    title: 'Founder & Chief Dental Officer',
    qualification: 'BDS, MDS — Harvard School of Dental Medicine',
    specialization: 'Implantology & Smile Design',
    experience: '18 Years',
    rating: 5.0,
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80',
    color: 'from-primary/10 to-cyan-50',
  },
  {
    name: 'Dr. Sara Al Mahmoud',
    title: 'Senior Orthodontist',
    qualification: 'BDS, Cert. Orthodontics — King Saud University',
    specialization: 'Clear Aligners & Braces',
    experience: '12 Years',
    rating: 4.9,
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80',
    color: 'from-violet-50 to-purple-50/40',
  },
  {
    name: 'Dr. Khalid Bin Nasser',
    title: 'Cosmetic Dentist',
    qualification: 'BDS, Diplomate ABCD — NYU College of Dentistry',
    specialization: 'Hollywood Smile & Veneers',
    experience: '10 Years',
    rating: 4.9,
    img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80',
    color: 'from-amber-50 to-yellow-50/40',
  },
  {
    name: 'Dr. Nour Al Rashid',
    title: 'Pediatric Dental Specialist',
    qualification: 'BDS, MScD Pediatrics — University of Toronto',
    specialization: 'Child Dentistry & Prevention',
    experience: '8 Years',
    rating: 5.0,
    img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80',
    color: 'from-emerald-50 to-green-50/40',
  },
]

function DoctorCard({ doc, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.55 }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      className={`group rounded-3xl overflow-hidden bg-gradient-to-br ${doc.color} border border-white/80 card-shadow hover:card-shadow-hover transition-shadow`}
    >
      {/* Photo */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={doc.img}
          alt={doc.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-transparent to-transparent" />

        {/* Experience badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary-dark text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
          {doc.experience} Exp.
        </div>

        {/* Name overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display font-bold text-white text-xl leading-tight">{doc.name}</h3>
          <p className="text-white/75 text-sm mt-0.5">{doc.title}</p>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-center gap-1.5 mb-3">
          {[...Array(5)].map((_, i) => (
            <FiStar
              key={i}
              className={`text-sm ${i < Math.floor(doc.rating) ? 'text-accent fill-accent' : 'text-slate-300'}`}
              fill={i < Math.floor(doc.rating) ? '#F59E0B' : 'none'}
            />
          ))}
          <span className="text-slate-500 text-xs ml-1">{doc.rating}</span>
        </div>

        <div className="flex items-start gap-2 mb-2">
          <FaStethoscope className="text-primary text-xs mt-1 flex-shrink-0" />
          <p className="text-slate-600 text-sm font-medium">{doc.specialization}</p>
        </div>

        <p className="text-slate-400 text-xs leading-relaxed">{doc.qualification}</p>
      </div>
    </motion.div>
  )
}

export default function Doctors() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-60px' })

  return (
    <section id="doctors" className="section-padding bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-primary/4 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 bg-primary/8 rounded-full">
            Our Specialists
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-5">
            Meet the{' '}
            <span className="text-gradient">Expert Team</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            International training, local heart. Our specialists are dedicated to delivering the highest level of care in the region.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc, i) => (
            <DoctorCard key={doc.name} doc={doc} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
