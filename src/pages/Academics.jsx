import { motion } from 'framer-motion'
import { FaChild, FaBook, FaUniversity, FaFlask, FaDesktop, FaFutbol, FaMusic, FaPaintBrush, FaGlobe } from 'react-icons/fa'
import { HiCheckCircle } from 'react-icons/hi'
import FacilitiesSection from '../components/FacilitiesSection'
import CallToAction from '../components/CallToAction'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }),
}

const programs = [
  {
    icon: FaChild,
    tag: 'Nursery – KG',
    title: 'Pre Primary',
    color: 'from-pink-400 to-rose-500',
    bg: 'bg-pink-50',
    points: [
      'Play-based learning methodology',
      'Foundational literacy and numeracy',
      'Motor skill development activities',
      'Social and emotional learning',
      'Creative arts and music integration',
    ],
  },
  {
    icon: FaBook,
    tag: 'Class I – V',
    title: 'Primary',
    color: 'from-blue-500 to-blue-700',
    bg: 'bg-blue-50',
    featured: true,
    points: [
      'Comprehensive CBSE curriculum',
      'Activity-based learning approach',
      'Environmental awareness projects',
      'Digital literacy introduction',
      'Sports and health education',
    ],
  },
  {
    icon: FaUniversity,
    tag: 'Class VI – X',
    title: 'Secondary',
    color: 'from-violet-500 to-violet-700',
    bg: 'bg-violet-50',
    points: [
      'Advanced Science, Math & Social Science',
      'Language proficiency programs',
      'Career counseling sessions',
      'National Olympiad preparation',
      'Leadership and life skills training',
    ],
  },
]

const methodology = [
  { icon: FaGlobe, title: 'Experiential Learning', desc: 'Real-world projects and field experiences that bring classroom concepts to life.' },
  { icon: FaFlask, title: 'STEM Integration', desc: 'Science, Technology, Engineering and Math woven into every subject.' },
  { icon: FaPaintBrush, title: 'Arts & Creativity', desc: 'Visual arts, music, and drama cultivate imagination and self-expression.' },
  { icon: FaFutbol, title: 'Physical Education', desc: 'Professional sports coaching builds teamwork, discipline and fitness.' },
  { icon: FaDesktop, title: 'Digital Learning', desc: 'Smart boards, tablets and coding labs prepare students for a digital world.' },
  { icon: FaMusic, title: 'Cultural Programs', desc: 'Annual events, competitions and cultural exchange deepen global awareness.' },
]

export default function Academics() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=1600&q=80"
            alt="Academics"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <span className="inline-block px-4 py-1.5 rounded-full glass text-white/90 text-sm font-semibold mb-5">
              Academic Excellence
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-5">
              Our <span className="text-amber-400">Academics</span>
            </h1>
            <p className="text-xl text-blue-100/90 max-w-2xl mx-auto">
              A rigorous, inspiring curriculum designed to challenge, engage, and empower every learner.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 30L720 50L1440 30V60H0V30Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-14"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
              Programs
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Academic <span className="text-gradient">Programs</span>
            </h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              Each stage is thoughtfully designed with age-appropriate curriculum and expert guidance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programs.map((prog, i) => (
              <motion.div
                key={prog.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.5}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`bg-white rounded-3xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 ${prog.featured ? 'ring-2 ring-blue-500' : ''}`}
              >
                {prog.featured && (
                  <div className="bg-blue-600 text-white text-xs font-bold text-center py-2 tracking-wider">
                    ★ MOST POPULAR PROGRAM
                  </div>
                )}
                <div className={`bg-gradient-to-br ${prog.color} p-8 text-white`}>
                  <div className={`w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-4`}>
                    <prog.icon className="text-2xl" />
                  </div>
                  <span className="text-sm font-medium text-white/75">{prog.tag}</span>
                  <h3 className="text-2xl font-bold mt-1">{prog.title}</h3>
                </div>
                <div className="p-8">
                  <ul className="space-y-3">
                    {prog.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-sm text-slate-600">
                        <HiCheckCircle className="text-blue-600 flex-shrink-0 text-lg" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-14"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-sm font-semibold mb-4">
              How We Teach
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Teaching <span className="text-gradient">Methodology</span>
            </h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              Activity-based, inquiry-driven learning that puts every student at the center.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {methodology.map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.3}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                className="flex gap-5 p-7 rounded-2xl border border-slate-100 hover:border-blue-200 card-shadow hover:card-shadow-hover transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                  <item.icon className="text-xl text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { num: '98%', label: 'Board Pass Rate' },
              { num: '250+', label: 'National Olympiad Medals' },
              { num: '40+', label: 'Merit Scholarships' },
              { num: '15+', label: 'IIT/NIT Selections' },
            ].map((s) => (
              <motion.div
                key={s.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <p className="text-4xl font-bold text-amber-400">{s.num}</p>
                <p className="text-blue-200 text-sm mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FacilitiesSection />
      <CallToAction />
    </>
  )
}
