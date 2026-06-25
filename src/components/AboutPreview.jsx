import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi'

const points = [
  'CBSE affiliated with outstanding board results',
  'Award-winning faculty with international training',
  'Cutting-edge STEM and arts integration programs',
  'Strong alumni network across the globe',
]

export default function AboutPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
              <img
                src="https://thumbs.dreamstime.com/b/group-school-kids-teacher-classroom-education-elementary-learning-people-concept-sitting-listening-to-57820297.jpg"
                alt="Students in classroom"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl border border-slate-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">30</span>
                </div>
                <div>
                  <p className="font-bold text-slate-900 leading-tight">Years of</p>
                  <p className="text-sm text-blue-600 font-semibold">Excellence</p>
                </div>
              </div>
            </motion.div>
            {/* Accent blob */}
            <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full bg-blue-100 -z-10" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-sm font-semibold mb-5">
              About MPS
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight mb-5">
              A Legacy of{' '}
              <span className="text-gradient">Learning</span> &{' '}
              <span className="gold-gradient">Growth</span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-6">
              Modern Public School has been a beacon of educational excellence since 1995. We believe every child is unique, and our mission is to ignite curiosity, foster creativity, and instill values that last a lifetime.
            </p>
            <p className="text-base text-slate-500 leading-relaxed mb-8">
              Our holistic curriculum blends rigorous academics with co-curricular activities, ensuring students are ready for the challenges of the modern world with confidence and character.
            </p>

            <ul className="space-y-3 mb-9">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <HiCheckCircle className="text-blue-600 flex-shrink-0 text-xl mt-0.5" />
                  <span className="text-slate-600 text-sm">{point}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/about"
              className="group inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-800 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:shadow-blue-200 hover:scale-105 transition-all duration-200"
            >
              Read More
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
