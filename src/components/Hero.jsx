import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80"
          alt="School building"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 hero-gradient opacity-85" />
      </div>

      {/* Floating shapes */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 right-16 w-64 h-64 rounded-full bg-blue-400/10 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-32 left-16 w-80 h-80 rounded-full bg-amber-400/10 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full bg-white/5 border border-white/10"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Admissions Open 2025–26</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Nurturing Young Minds,{' '}
            <span className="text-amber-400">Building Future</span>{' '}
            Leaders
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg sm:text-xl text-blue-100/90 leading-relaxed mb-10 max-w-xl"
          >
            Where academic excellence meets holistic growth. Join a community dedicated to shaping confident, compassionate, and capable leaders for tomorrow.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              className="group px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-400 text-white font-semibold rounded-full shadow-xl hover:shadow-amber-400/30 hover:scale-105 transition-all duration-200 flex items-center gap-2"
            >
              Admission Open
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/gallery"
              className="px-8 py-4 glass text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-200"
            >
              Explore Campus
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-wrap gap-8 mt-16 pt-10 border-t border-white/15"
          >
            {[
              { number: '30+', label: 'Years of Excellence' },
              { number: '2500+', label: 'Students Enrolled' },
              { number: '150+', label: 'Expert Faculty' },
              { number: '98%', label: 'Board Pass Rate' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-amber-400">{stat.number}</p>
                <p className="text-sm text-blue-200/80 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 40L60 46.7C120 53 240 67 360 66.7C480 67 600 53 720 46.7C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V80H0V40Z" fill="#f8fafc" />
        </svg>
      </div>
    </section>
  )
}
