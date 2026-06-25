import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Parent of Class VII Student',
    type: 'Parent',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80',
    quote: 'MPS has been transformational for my daughter. The teachers genuinely care about each child\'s growth. She has blossomed academically and socially beyond our expectations.',
  },
  {
    name: 'Arjun Mehta',
    role: 'Class X Student',
    type: 'Student',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop&q=80',
    quote: 'The smart classrooms and project-based learning here make studying fun! I won the National Science Olympiad this year — something I couldn\'t have done without the support of my teachers.',
  },
  {
    name: 'Meera Iyer',
    role: 'Alumni, IIT Delhi Engineer',
    type: 'Alumni',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=100&h=100&fit=crop&q=80',
    quote: 'The values and critical thinking skills MPS instilled in me have guided my entire career. It\'s not just a school — it\'s a launchpad for life. I owe so much of my success to this institution.',
  },
]

const typeColors = {
  Parent: 'bg-blue-100 text-blue-700',
  Student: 'bg-amber-100 text-amber-700',
  Alumni: 'bg-emerald-100 text-emerald-700',
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-sm font-semibold mb-4">
            Voices from Our Community
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            What They <span className="gold-gradient">Say About Us</span>
          </h2>
        </motion.div>

        {/* Desktop: all 3 cards */}
        <div className="hidden md:grid grid-cols-3 gap-7">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              viewport={{ once: true }}
              className="bg-slate-50 rounded-3xl p-8 card-shadow hover:card-shadow-hover transition-all duration-300 relative"
            >
              <FaQuoteLeft className="text-blue-200 text-4xl mb-5" />
              <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-5 border-t border-slate-200">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-100" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
                <span className={`ml-auto px-2.5 py-1 rounded-full text-xs font-semibold ${typeColors[t.type]}`}>
                  {t.type}
                </span>
              </div>
              <div className="flex gap-1 mt-3">
                {[...Array(5)].map((_, s) => <FaStar key={s} className="text-amber-400 text-xs" />)}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: single card slider */}
        <div className="md:hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-50 rounded-3xl p-8 card-shadow"
            >
              <FaQuoteLeft className="text-blue-200 text-4xl mb-5" />
              <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">"{testimonials[current].quote}"</p>
              <div className="flex items-center gap-3 pt-5 border-t border-slate-200">
                <img src={testimonials[current].avatar} alt={testimonials[current].name} className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-100" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">{testimonials[current].name}</p>
                  <p className="text-xs text-slate-500">{testimonials[current].role}</p>
                </div>
                <span className={`ml-auto px-2.5 py-1 rounded-full text-xs font-semibold ${typeColors[testimonials[current].type]}`}>
                  {testimonials[current].type}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors">
              <HiChevronLeft />
            </button>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-blue-600 w-6' : 'bg-slate-300'}`} />
            ))}
            <button onClick={next} className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors">
              <HiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
