import { motion } from 'framer-motion'
import { FaDesktop, FaFlask, FaBook, FaFutbol, FaBus, FaTv } from 'react-icons/fa'

const facilities = [
  { icon: FaDesktop, label: 'Computer Lab', desc: '100+ workstations with high-speed internet', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: FaFlask, label: 'Science Lab', desc: 'Physics, Chemistry & Biology labs', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: FaBook, label: 'Library', desc: '15,000+ books, digital catalog & reading zones', color: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: FaFutbol, label: 'Sports Ground', desc: 'Multi-sport ground with athletics track', color: 'text-rose-600', bg: 'bg-rose-50' },
  { icon: FaBus, label: 'Transport', desc: 'GPS-tracked fleet covering 30+ routes', color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: FaTv, label: 'Smart Classes', desc: 'Interactive boards in every classroom', color: 'text-cyan-600', bg: 'bg-cyan-50' },
]

export default function FacilitiesSection() {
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
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold mb-4">
            World-Class Infrastructure
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Exceptional <span className="text-gradient">Facilities</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Everything your child needs to learn, play, and grow — all within a single campus.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="flex items-start gap-5 p-6 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white card-shadow hover:card-shadow-hover transition-all duration-300 group"
            >
              <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className={`text-xl ${item.color}`} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">{item.label}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
