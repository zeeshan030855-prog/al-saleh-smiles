import React, { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiCalendar, FiUser, FiPhone, FiCheckCircle } from 'react-icons/fi'
import { RiToothLine } from 'react-icons/ri'

const treatments = [
  'Dental Implants',
  'Orthodontics / Braces',
  'Hollywood Smile',
  'Teeth Whitening',
  'Root Canal Treatment',
  'Pediatric Dentistry',
  'Dental Crown & Bridge',
  'Gum Disease Treatment',
  'Emergency Dental Care',
  'General Checkup & Cleaning',
]

const inputClass =
  'w-full bg-white border border-slate-200 text-slate-800 placeholder-slate-400 rounded-xl px-4 py-3.5 text-sm font-medium focus:border-primary transition-all duration-200'

export default function Appointment() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', treatment: '', date: '', notes: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1400))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section id="appointment" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/60 to-white pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-primary/6 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Info panel */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65 }}
          >
            <span className="inline-block text-primary text-xs font-bold tracking-[0.2em] uppercase mb-5 px-4 py-1.5 bg-primary/8 rounded-full">
              Book Appointment
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-snug">
              Your Smile Journey{' '}
              <span className="text-gradient">Begins Today</span>
            </h2>
            <p className="text-slate-500 text-base leading-relaxed mb-10">
              Complete the form and our patient care team will confirm your appointment within 2 hours. First consultation is complimentary.
            </p>

            {/* Highlights */}
            <div className="space-y-5">
              {[
                { icon: <FiCheckCircle />, text: 'Free first consultation — no strings attached' },
                { icon: <FiCheckCircle />, text: 'Same-day appointments available for emergencies' },
                { icon: <FiCheckCircle />, text: 'Flexible hours: Saturday to Thursday, 9am – 9pm' },
                { icon: <FiCheckCircle />, text: 'We accept all major insurance providers' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="flex items-center gap-3 text-slate-600 text-sm"
                >
                  <span className="text-primary text-lg flex-shrink-0">{item.icon}</span>
                  {item.text}
                </motion.div>
              ))}
            </div>

            {/* Clinic image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="mt-10 rounded-2xl overflow-hidden shadow-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=700&q=80"
                alt="Al Saleh Smiles clinic interior"
                className="w-full h-40 object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.65 }}
          >
            <div className="bg-white rounded-3xl p-8 card-shadow border border-slate-100">
              {/* Form header */}
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                  <RiToothLine className="text-xl" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Book Your Visit</p>
                  <p className="text-xs text-slate-400">Response within 2 hours</p>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FiCheckCircle className="text-emerald-500 text-3xl" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-800 mb-2">Appointment Requested!</h3>
                    <p className="text-slate-500 text-sm max-w-xs mx-auto">
                      Our patient care team will call you within 2 hours to confirm your booking, <span className="font-medium">{form.name}</span>.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', treatment: '', date: '', notes: '' }) }}
                      className="mt-6 text-primary text-sm font-semibold underline underline-offset-2"
                    >
                      Book another appointment
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    {/* Name */}
                    <div className="relative">
                      <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        type="text"
                        placeholder="Full Name"
                        className={`${inputClass} pl-10`}
                      />
                    </div>

                    {/* Phone */}
                    <div className="relative">
                      <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        type="tel"
                        placeholder="Phone Number (e.g. 05XXXXXXXX)"
                        className={`${inputClass} pl-10`}
                      />
                    </div>

                    {/* Treatment */}
                    <div className="relative">
                      <RiToothLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
                      <select
                        name="treatment"
                        value={form.treatment}
                        onChange={handleChange}
                        required
                        className={`${inputClass} pl-10 appearance-none`}
                      >
                        <option value="">Select Treatment</option>
                        {treatments.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    {/* Date */}
                    <div className="relative">
                      <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        required
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        className={`${inputClass} pl-10`}
                      />
                    </div>

                    {/* Notes */}
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Additional notes or concerns (optional)"
                      className={`${inputClass} resize-none`}
                    />

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileTap={{ scale: 0.97 }}
                      className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending Request...
                        </>
                      ) : (
                        <>
                          <FiCalendar />
                          Confirm Appointment
                        </>
                      )}
                    </motion.button>

                    <p className="text-center text-xs text-slate-400 pt-1">
                      By submitting, you agree to our{' '}
                      <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
