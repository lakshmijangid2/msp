import { motion } from 'framer-motion'
import { HiCheckCircle } from 'react-icons/hi'
import { FaEye, FaBullseye, FaQuoteLeft, FaStar, FaAward, FaUserGraduate, FaHandshake, FaLightbulb } from 'react-icons/fa'
import CallToAction from '../components/CallToAction'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }),
}

const timeline = [
  { year: '1995', title: 'Foundation', desc: 'Established with a vision for quality education for all.' },
  { year: '2002', title: 'CBSE Affiliation', desc: 'Received full CBSE affiliation and launched secondary classes.' },
  { year: '2010', title: 'Smart Campus', desc: 'Upgraded to fully digital smart classrooms and modern labs.' },
  { year: '2018', title: 'ISO Certified', desc: 'Awarded ISO 9001:2015 certification for quality management.' },
  { year: '2023', title: 'NAAC Accredited', desc: 'Received A+ grade from NAAC for academic excellence.' },
]

const whyChoose = [
  { icon: FaAward, title: 'Award-Winning Institution', desc: 'Recognized nationally for academic excellence and innovation in teaching.' },
  { icon: FaUserGraduate, title: 'Holistic Development', desc: 'Equal focus on academics, arts, sports, and character building.' },
  { icon: FaHandshake, title: 'Strong Community', desc: 'Active parent-teacher collaboration that creates a supportive ecosystem.' },
  { icon: FaLightbulb, title: 'Innovative Learning', desc: 'Progressive pedagogy that inspires curiosity and critical thinking.' },
]

export default function About() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80"
            alt="School"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <span className="inline-block px-4 py-1.5 rounded-full glass text-white/90 text-sm font-semibold mb-5">
              Our Story
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-5">About <span className="text-amber-400">MPS</span></h1>
            <p className="text-xl text-blue-100/90 max-w-2xl mx-auto">
              Three decades of nurturing excellence, building character, and shaping the future.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 30L720 50L1440 30V60H0V30Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* School Overview */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80"
                  alt="School overview"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl p-5 shadow-xl border border-slate-100 flex items-center gap-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <FaStar key={i} className="text-amber-400" />)}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">Ranked #1</p>
                  <p className="text-xs text-slate-500">in the district</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-5">
                School Overview
              </span>
              <h2 className="text-4xl font-bold text-slate-900 mb-5">
                Three Decades of <span className="text-gradient">Educational Excellence</span>
              </h2>
              <p className="text-slate-500 leading-relaxed mb-4">
                Founded in 1995, Modern Public School (MPS) has grown from a modest institution into one of the region's most respected educational establishments. We serve over 2,500 students across Nursery to Class XII with an unwavering commitment to excellence.
              </p>
              <p className="text-slate-500 leading-relaxed mb-6">
                Our approach blends the best of traditional values with modern educational practices. We cultivate an environment where every student feels valued, challenged, and inspired to reach their full potential.
              </p>
              <ul className="space-y-3">
                {['CBSE Affiliated (Affiliation No. 2130067)', 'ISO 9001:2015 Certified Institution', 'NAAC A+ Accredited', 'National Award for Excellence in Education 2022'].map(pt => (
                  <li key={pt} className="flex items-center gap-3 text-sm text-slate-600">
                    <HiCheckCircle className="text-blue-600 text-xl flex-shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Our <span className="text-gradient">Vision</span> & <span className="gold-gradient">Mission</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="relative bg-gradient-to-br from-blue-900 to-blue-700 rounded-3xl p-10 text-white overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
                <FaEye className="text-2xl text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-blue-100 leading-relaxed">
                To be a globally recognized institution that empowers every learner to become a lifelong learner, responsible citizen, and compassionate leader who contributes meaningfully to society.
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="relative bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl p-10 text-white overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
                <FaBullseye className="text-2xl text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-amber-50 leading-relaxed">
                To provide a stimulating, inclusive, and values-driven learning environment that fosters academic excellence, creativity, physical well-being, and strong moral character in every student.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-white rounded-3xl p-10 lg:p-14 card-shadow"
          >
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              <div className="flex-shrink-0 text-center">
                <div className="w-36 h-36 rounded-3xl overflow-hidden ring-4 ring-blue-100 mx-auto">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&q=80"
                    alt="Principal"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-bold text-slate-900 mt-4">Dr. Rajesh Kumar</p>
                <p className="text-sm text-blue-600 font-medium">Principal, MPS</p>
              </div>
              <div>
                <FaQuoteLeft className="text-blue-200 text-4xl mb-5" />
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Principal's Message</h3>
                <p className="text-slate-500 leading-relaxed mb-4">
                  At Modern Public School, we believe that every child carries within them an extraordinary potential waiting to be unlocked. Our role as educators is not merely to transfer knowledge, but to ignite a passion for learning that lasts a lifetime.
                </p>
                <p className="text-slate-500 leading-relaxed mb-4">
                  We strive to create an ecosystem where academic rigor meets creative freedom, where discipline is balanced with joy, and where every child — regardless of background — has the opportunity to shine.
                </p>
                <p className="text-slate-500 leading-relaxed">
                  I warmly invite you to be part of the MPS family, and together, let us build a brighter future for our children and our nation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose MPS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
              Our Strengths
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Why Choose <span className="text-gradient">MPS</span>?
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.5}
                className="text-center p-7 rounded-2xl border border-slate-100 hover:border-blue-200 card-shadow hover:card-shadow-hover transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-5 group-hover:bg-blue-600 transition-colors duration-300">
                  <item.icon className="text-2xl text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our <span className="text-gradient">Journey</span>
            </h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-0.5 bg-blue-100 lg:-translate-x-0.5" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i * 0.5}
                  className={`relative flex items-start gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} pl-16 lg:pl-0`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 lg:left-1/2 lg:-translate-x-1/2 w-5 h-5 rounded-full bg-blue-600 border-4 border-blue-100 flex-shrink-0 mt-1" />
                  {/* Card */}
                  <div className={`flex-1 bg-white rounded-2xl p-6 card-shadow ${i % 2 === 0 ? 'lg:mr-10' : 'lg:ml-10'}`}>
                    <span className="text-blue-600 font-bold text-sm">{item.year}</span>
                    <h3 className="font-bold text-slate-900 mt-1 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                  <div className="hidden lg:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  )
}
