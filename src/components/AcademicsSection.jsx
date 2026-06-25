import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaChild, FaBook, FaUniversity } from 'react-icons/fa'
import { HiArrowRight } from 'react-icons/hi'

const programs = [
  {
    icon: FaChild,
    tag: 'Nursery – KG',
    title: 'Pre Primary',
    desc: 'A nurturing play-based learning environment where young explorers develop social skills, creativity, and a love for learning.',
    color: 'from-pink-400 to-rose-500',
    bg: 'bg-pink-50',
    border: 'border-pink-100',
  },
  {
    icon: FaBook,
    tag: 'Class I – V',
    title: 'Primary',
    desc: 'Building strong foundations in literacy, numeracy, science, and the arts through interactive and experiential learning.',
    color: 'from-blue-500 to-blue-700',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    featured: true,
  },
  {
    icon: FaUniversity,
    tag: 'Class VI – X',
    title: 'Secondary',
    desc: 'Comprehensive CBSE curriculum with advanced labs, project-based learning, and career guidance to unlock each student\'s potential.',
    color: 'from-violet-500 to-violet-700',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
  },
]

export default function AcademicsSection() {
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
            Academics
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Our <span className="text-gradient">Academic</span> Programs
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Structured learning pathways designed to nurture potential at every stage of a child's development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {programs.map((prog, i) => (
            <motion.div
              key={prog.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: i * 0.14 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className={`relative rounded-3xl p-8 bg-white card-shadow hover:card-shadow-hover transition-all duration-300 border ${prog.border} group overflow-hidden`}
            >
              {prog.featured && (
                <div className="absolute top-5 right-5 px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
                  Most Popular
                </div>
              )}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${prog.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <prog.icon className="text-white text-2xl" />
              </div>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${prog.bg} text-slate-600`}>
                {prog.tag}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-3 mb-3">{prog.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">{prog.desc}</p>
              <Link
                to="/academics"
                className={`inline-flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${prog.color} bg-clip-text text-transparent group-hover:gap-3 transition-all duration-200`}
              >
                Learn More <HiArrowRight className="text-blue-600" />
              </Link>
              {/* Decorative corner */}
              <div className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${prog.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/academics"
            className="group inline-flex items-center gap-2 px-7 py-3.5 border-2 border-blue-600 text-blue-600 font-semibold rounded-full hover:bg-blue-600 hover:text-white transition-all duration-200"
          >
            View All Programs
            <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
