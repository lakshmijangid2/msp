import { Link } from 'react-router-dom'
import { FaGraduationCap, FaFacebook, FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa'
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center">
                <FaGraduationCap className="text-white text-xl" />
              </div>
              <div>
                <p className="font-bold text-white text-lg leading-tight">MPS</p>
                <p className="text-xs text-blue-400">Modern Public School</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 mb-6">
              Nurturing young minds and building future leaders through quality education, innovation, and holistic development since 1995.
            </p>
            <div className="flex gap-3">
              {[FaFacebook, FaInstagram, FaYoutube, FaTwitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors duration-200"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/academics', label: 'Academics' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 hover:text-blue-400 transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Programs</h3>
            <ul className="space-y-3">
              {['Pre Primary (Nursery–KG)', 'Primary (Class I–V)', 'Secondary (Class VI–X)', 'Senior Secondary (XI–XII)', 'Activity Based Learning', 'Sports & Cultural'].map((item) => (
                <li key={item}>
                  <span className="text-sm text-slate-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-slate-400">
                <HiLocationMarker className="text-blue-400 flex-shrink-0 mt-0.5 text-base" />
                <span>123 Education Lane, Knowledge Park, New Delhi – 110001</span>
              </li>
              <li className="flex gap-3 text-sm text-slate-400">
                <HiPhone className="text-blue-400 flex-shrink-0 mt-0.5 text-base" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex gap-3 text-sm text-slate-400">
                <HiMail className="text-blue-400 flex-shrink-0 mt-0.5 text-base" />
                <span>admissions@modernpublicschool.edu.in</span>
              </li>
            </ul>
            <div className="mt-5 p-3 rounded-xl bg-blue-900/30 border border-blue-800/40">
              <p className="text-xs text-blue-300 font-medium">Office Hours</p>
              <p className="text-xs text-slate-400 mt-1">Mon – Sat: 8:00 AM – 4:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Modern Public School. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Designed with <span className="text-red-400">♥</span> for excellence in education
          </p>
        </div>
      </div>
    </footer>
  )
}
