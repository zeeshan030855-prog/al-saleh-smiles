import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMapPin, FiPhone, FiClock, FiMail } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const contactItems = [
  {
    icon: <FiMapPin />,
    label: 'Address',
    lines: ['King Fahd Road, Khobar 34441', 'Eastern Province, Saudi Arabia'],
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: <FiPhone />,
    label: 'Phone',
    lines: ['+966 50 123 4567', '+966 13 876 5432'],
    href: 'tel:+966501234567',
    color: 'bg-sky-50 text-sky-600',
  },
  {
    icon: <FaWhatsapp />,
    label: 'WhatsApp',
    lines: ['Chat with us directly', 'Quick response guaranteed'],
    href: 'https://wa.me/966501234567',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: <FiMail />,
    label: 'Email',
    lines: ['hello@alsalehsmiles.sa', 'appointments@alsalehsmiles.sa'],
    color: 'bg-violet-50 text-violet-600',
  },
  {
    icon: <FiClock />,
    label: 'Working Hours',
    lines: ['Sat – Thu: 9:00 AM – 9:00 PM', 'Friday: 4:00 PM – 9:00 PM'],
    color: 'bg-amber-50 text-amber-600',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 bg-primary/8 rounded-full">
            Find Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-5">
            Visit{' '}
            <span className="text-gradient">Al Saleh Smiles</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Conveniently located in Al Khobar. We'd love to welcome you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-3 rounded-3xl overflow-hidden shadow-xl min-h-[400px] relative bg-slate-100"
          >
            {/* Embedded Google Maps iframe — replace src with real embed URL */}
            <iframe
              title="Al Saleh Smiles Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.5!2d50.2083!3d26.2172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDEzJzAxLjkiTiA1MMKwMTInMjkuOSJF!5e0!3m2!1sen!2ssa!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            />
            {/* Overlay badge */}
            <div className="absolute bottom-4 left-4 bg-white rounded-xl px-4 py-3 card-shadow z-10 flex items-center gap-2.5">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm">
                <FiMapPin />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-xs">Al Saleh Smiles</p>
                <p className="text-slate-400 text-[10px]">King Fahd Road, Khobar</p>
              </div>
            </div>
          </motion.div>

          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.65 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {contactItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('https') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-2xl border border-slate-100 hover:border-primary/30 hover:shadow-md transition-all duration-200 group bg-white"
                  >
                    <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center text-lg flex-shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium mb-0.5">{item.label}</p>
                      {item.lines.map((l) => (
                        <p key={l} className="text-slate-700 text-sm font-medium group-hover:text-primary transition-colors">
                          {l}
                        </p>
                      ))}
                    </div>
                  </a>
                ) : (
                  <div className="flex items-start gap-4 p-4 rounded-2xl border border-slate-100 bg-white">
                    <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center text-lg flex-shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium mb-0.5">{item.label}</p>
                      {item.lines.map((l) => (
                        <p key={l} className="text-slate-700 text-sm font-medium">{l}</p>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
