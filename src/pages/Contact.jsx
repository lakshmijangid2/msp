import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiPhone, HiMail, HiLocationMarker, HiClock, HiCheckCircle } from 'react-icons/hi'
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }),
}

const contactInfo = [
  { icon: HiLocationMarker, label: 'Address', value: '123 Education Lane, Knowledge Park, New Delhi – 110001', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: HiPhone, label: 'Phone', value: '+91 98765 43210 / +91 11 2345 6789', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: HiMail, label: 'Email', value: 'admissions@modernpublicschool.edu.in', color: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: HiClock, label: 'Office Hours', value: 'Monday – Saturday: 8:00 AM – 4:00 PM', color: 'text-violet-600', bg: 'bg-violet-50' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', grade: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=1600&q=80"
            alt="Contact"
            className="w-full h-full object-cover opacity-15"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <span className="inline-block px-4 py-1.5 rounded-full glass text-white/90 text-sm font-semibold mb-5">
              Get In Touch
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-5">
              Contact <span className="text-amber-400">Us</span>
            </h1>
            <p className="text-xl text-blue-100/90 max-w-2xl mx-auto">
              We'd love to hear from you. Reach out for admissions, enquiries, or just to say hello.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 30L720 50L1440 30V60H0V30Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left: Info */}
            <div className="lg:col-span-2 space-y-5">
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              >
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Contact <span className="text-gradient">Information</span></h2>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  Our admissions team is here to answer all your questions and guide you through the enrollment process.
                </p>
              </motion.div>

              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.label}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i * 0.5}
                  className="flex gap-4 p-5 bg-white rounded-2xl card-shadow"
                >
                  <div className={`w-12 h-12 rounded-xl ${info.bg} flex items-center justify-center flex-shrink-0`}>
                    <info.icon className={`text-xl ${info.color}`} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">{info.label}</p>
                    <p className="text-sm text-slate-700 font-medium">{info.value}</p>
                  </div>
                </motion.div>
              ))}

              {/* Social */}
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
                className="p-5 bg-white rounded-2xl card-shadow"
              >
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-4">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { Icon: FaFacebook, color: 'hover:bg-blue-600' },
                    { Icon: FaInstagram, color: 'hover:bg-pink-600' },
                    { Icon: FaYoutube, color: 'hover:bg-red-600' },
                    { Icon: FaTwitter, color: 'hover:bg-sky-500' },
                  ].map(({ Icon, color }, i) => (
                    <a
                      key={i}
                      href="#"
                      className={`w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center ${color} hover:text-white transition-all duration-200 text-slate-600`}
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right: Form */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-3xl p-8 lg:p-10 card-shadow">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-5">
                      <HiCheckCircle className="text-emerald-500 text-4xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                    <p className="text-slate-500 mb-6">Thank you for reaching out. Our admissions team will contact you within 24 hours.</p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', grade: '', message: '' }) }}
                      className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Admission Enquiry</h2>
                    <p className="text-slate-500 text-sm mb-8">Fill in your details and we'll get back to you shortly.</p>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name <span className="text-red-500">*</span></label>
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="Your full name"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address <span className="text-red-500">*</span></label>
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="your@email.com"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number</label>
                          <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Seeking Admission For</label>
                          <select
                            name="grade"
                            value={form.grade}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-600 bg-white"
                          >
                            <option value="">Select Grade</option>
                            <option>Nursery</option>
                            <option>LKG / UKG</option>
                            <option>Class I – III</option>
                            <option>Class IV – V</option>
                            <option>Class VI – VIII</option>
                            <option>Class IX – X</option>
                            <option>Class XI – XII</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Tell us about your child or any specific questions you have..."
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none placeholder-slate-400"
                        />
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-blue-800 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-blue-200 transition-all duration-200 text-sm"
                      >
                        Send Enquiry →
                      </motion.button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Google Maps Placeholder */}
      <section className="pb-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="rounded-3xl overflow-hidden card-shadow h-80 bg-slate-200 relative"
          >
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80"
              alt="Map placeholder"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="glass rounded-2xl px-8 py-5 text-center">
                <HiLocationMarker className="text-blue-600 text-3xl mx-auto mb-2" />
                <p className="font-bold text-white text-lg">Modern Public School</p>
                <p className="text-white/80 text-sm mt-1">123 Education Lane, Knowledge Park, New Delhi</p>
                <a
                  href="#"
                  className="inline-block mt-3 px-5 py-2 bg-blue-600 text-white text-xs font-semibold rounded-full hover:bg-blue-700 transition-colors"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
