import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import 'swiper/css'
import 'swiper/css/pagination'

const testimonials = [
  {
    name: 'Fatima Al Quraishi',
    role: 'Hollywood Smile Patient',
    review: 'I traveled from Riyadh specifically for Dr. Ahmed's team. The Hollywood Smile they gave me completely transformed my confidence. The clinic feels like a 5-star hotel, and the attention to detail is unmatched anywhere in the Kingdom.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
    date: 'March 2024',
  },
  {
    name: 'Mohammed Bin Hamdan',
    role: 'Dental Implants Patient',
    review: 'After losing a tooth in an accident, I was devastated. Dr. Al Saleh and his implant team made the whole process seamless. Six weeks later I have a permanent tooth that feels completely natural. Exceptional care from start to finish.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    date: 'January 2024',
  },
  {
    name: 'Nora Al Basha',
    role: 'Orthodontics Patient',
    review: 'Dr. Sara is an absolute artist. My clear aligner treatment finished 3 months ahead of schedule, and my results are perfect. The clinic is immaculate, the staff are warm, and every appointment felt like a luxury experience.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
    date: 'February 2024',
  },
  {
    name: 'Omar Al Zubaid',
    role: 'Teeth Whitening Patient',
    review: 'Walked in with stained teeth and walked out with a movie-star smile in just one session. The laser whitening technology they use is next level. Professional, quick, and the results speak for themselves.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    date: 'April 2024',
  },
  {
    name: 'Hessa Al Mansoori',
    role: 'Pediatric Dentistry Patient',
    review: 'Bringing my 6-year-old to the dentist used to be a nightmare. Dr. Nour and her team made the whole experience magical. My son actually asks to come back — I never thought I'd say that about a dental clinic!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&q=80',
    date: 'March 2024',
  },
  {
    name: 'Abdulrahman Al Mutairi',
    role: 'Full Smile Makeover Patient',
    review: 'I was quoted double the price at two other clinics in Riyadh. Al Saleh Smiles delivered premium results at a fair price with zero compromise on quality. The 3D imaging before treatment gave me full confidence in the plan.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    date: 'May 2024',
  },
]

function TestimonialCard({ t }) {
  return (
    <div className="bg-white rounded-3xl p-7 card-shadow h-full flex flex-col">
      {/* Stars */}
      <div className="flex gap-1 mb-5">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} className="text-accent text-sm" />
        ))}
      </div>

      {/* Quote icon */}
      <FaQuoteLeft className="text-primary/20 text-3xl mb-4" />

      {/* Review text */}
      <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-6 italic">
        "{t.review}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3.5 pt-5 border-t border-slate-100">
        <img
          src={t.avatar}
          alt={t.name}
          className="w-11 h-11 rounded-full object-cover ring-2 ring-primary/20"
        />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-800 text-sm truncate">{t.name}</p>
          <p className="text-primary text-xs font-medium">{t.role}</p>
        </div>
        <span className="text-slate-300 text-xs flex-shrink-0">{t.date}</span>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-60px' })

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-br from-primary-dark to-primary relative overflow-hidden">
      {/* BG texture */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-white/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-amber-300 text-xs font-bold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 bg-white/10 rounded-full border border-white/20">
            Patient Stories
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            Smiles That Speak{' '}
            <span className="text-amber-300">For Themselves</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Over 5,000 patients have trusted us with their smiles. Here's what they say.
          </p>

          {/* Google Rating badge */}
          <div className="inline-flex items-center gap-2 mt-6 bg-white/10 border border-white/20 backdrop-blur-sm text-white px-5 py-2.5 rounded-full">
            <FaStar className="text-amber-300" />
            <span className="font-bold">4.9</span>
            <span className="text-white/60 text-sm">· 1,247 Google Reviews</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name} className="h-auto">
                <TestimonialCard t={t} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
