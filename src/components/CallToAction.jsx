import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'

export default function CallToAction() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-blue-400/10 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, -8, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-amber-400/10 blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Limited Seats Available</span>
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">
            Admissions Open for{' '}
            <span className="text-amber-400">2025–26</span>
          </h2>
          <p className="text-lg text-blue-100/90 leading-relaxed mb-10 max-w-xl mx-auto">
            Give your child the gift of world-class education. Secure their seat at Modern Public School today — before it's too late.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className="group px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-400 text-white font-semibold rounded-full shadow-xl hover:shadow-amber-400/30 hover:scale-105 transition-all duration-200 flex items-center gap-2"
            >
              Apply Now
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 glass text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-200"
            >
              Contact Us
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            {['CBSE Affiliated', 'ISO Certified', 'Award-Winning Faculty', 'NAAC Accredited'].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-blue-200/80 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                {badge}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
