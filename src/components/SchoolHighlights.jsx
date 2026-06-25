import { motion } from 'framer-motion'
import { FaChalkboardTeacher, FaLaptop, FaRunning, FaShieldAlt } from 'react-icons/fa'

const highlights = [
  {
    icon: FaChalkboardTeacher,
    title: 'Experienced Teachers',
    desc: 'Our faculty comprises seasoned educators with advanced degrees and a passion for student success.',
    color: 'from-blue-500 to-blue-600',
    light: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: FaLaptop,
    title: 'Smart Classrooms',
    desc: 'State-of-the-art digital classrooms with interactive boards and AI-assisted learning tools.',
    color: 'from-violet-500 to-violet-600',
    light: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
  {
    icon: FaRunning,
    title: 'Sports Activities',
    desc: 'Comprehensive sports programs with professional coaching in 15+ sports disciplines.',
    color: 'from-amber-500 to-amber-600',
    light: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
  {
    icon: FaShieldAlt,
    title: 'Safe Campus',
    desc: '24/7 CCTV surveillance, trained security staff, and a fully gated campus for complete peace of mind.',
    color: 'from-emerald-500 to-emerald-600',
    light: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: 'easeOut' },
  }),
}

export default function SchoolHighlights() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
            Why Choose Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            What Makes Us <span className="text-gradient">Different</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            We go beyond academics to offer every child an environment where they can truly thrive.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-7 card-shadow hover:card-shadow-hover transition-all duration-300 group cursor-default"
            >
              <div className={`w-14 h-14 rounded-2xl ${item.light} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className={`text-2xl ${item.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              <div className={`mt-5 w-10 h-1 rounded-full bg-gradient-to-r ${item.color} group-hover:w-full transition-all duration-500`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
