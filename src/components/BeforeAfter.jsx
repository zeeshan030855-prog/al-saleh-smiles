import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const cases = [
  {
    treatment: 'Hollywood Smile',
    duration: '3 Sessions',
    beforeImg: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80',
    afterImg: 'https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=600&q=80',
    description: 'Full smile makeover with ultra-thin porcelain veneers',
  },
  {
    treatment: 'Teeth Whitening',
    duration: '1 Session',
    beforeImg: 'https://images.unsplash.com/photo-1606811842127-2e04b3c6e3d7?w=600&q=80',
    afterImg: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=600&q=80',
    description: '10 shades brighter with laser whitening technology',
  },
  {
    treatment: 'Dental Implants',
    duration: '6 Weeks',
    beforeImg: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80',
    afterImg: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=600&q=80',
    description: 'Full arch restoration with titanium implants',
  },
  {
    treatment: 'Orthodontics',
    duration: '12 Months',
    beforeImg: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=600&q=80',
    afterImg: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80',
    description: 'Clear aligner therapy for perfectly straight teeth',
  },
]

function CaseCard({ c }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden card-shadow group">
      <div className="grid grid-cols-2 relative">
        {/* Before */}
        <div className="relative overflow-hidden">
          <img
            src={c.beforeImg}
            alt={`Before ${c.treatment}`}
            className="w-full h-56 sm:h-72 object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
          <span className="absolute bottom-3 left-3 bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Before
          </span>
        </div>

        {/* After */}
        <div className="relative overflow-hidden">
          <img
            src={c.afterImg}
            alt={`After ${c.treatment}`}
            className="w-full h-56 sm:h-72 object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
          <span className="absolute bottom-3 right-3 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            After
          </span>
        </div>

        {/* Divider */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-white/80 z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center z-20">
          <span className="text-primary font-bold text-xs">↔</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-slate-800 text-lg mb-1">{c.treatment}</h3>
          <p className="text-slate-500 text-sm">{c.description}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-xs text-slate-400 mb-0.5">Treatment Time</div>
          <div className="bg-primary/10 text-primary text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
            {c.duration}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function BeforeAfter() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 bg-primary/8 rounded-full">
            Real Results
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-5">
            Smile{' '}
            <span className="text-gradient">Transformations</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Real results from real patients. Every case is a testament to our team's precision and artistry.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation
            breakpoints={{
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 2 },
            }}
            className="pb-12"
          >
            {cases.map((c) => (
              <SwiperSlide key={c.treatment}>
                <CaseCard c={c} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
