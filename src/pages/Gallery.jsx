import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const categories = ['All', 'Campus', 'Events', 'Sports', 'Activities']

const allImages = [
  { src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&q=80', alt: 'School Campus', cat: 'Campus' },
  { src: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=700&q=80', alt: 'Classroom Learning', cat: 'Activities' },
  { src: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=700&q=80', alt: 'Science Lab', cat: 'Activities' },
  { src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=80', alt: 'Sports Day', cat: 'Sports' },
  { src: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=700&q=80', alt: 'Annual Day', cat: 'Events' },
  { src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=700&q=80', alt: 'Student Activity', cat: 'Activities' },
  { src: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=700&q=80', alt: 'School Library', cat: 'Campus' },
  { src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700&q=80', alt: 'School Building', cat: 'Campus' },
  { src: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=700&q=80', alt: 'Cricket Match', cat: 'Sports' },
  { src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80', alt: 'Science Fair', cat: 'Events' },
  { src: 'https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=700&q=80', alt: 'Art Class', cat: 'Activities' },
  { src: 'https://images.unsplash.com/photo-1574873228584-bb2e77d1d773?w=700&q=80', alt: 'Football Team', cat: 'Sports' },
]

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = active === 'All' ? allImages : allImages.filter(img => img.cat === active)

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=1600&q=80"
            alt="Gallery hero"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 rounded-full glass text-white/90 text-sm font-semibold mb-5">
              Photo Gallery
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-5">
              Life at <span className="text-amber-400">MPS</span>
            </h1>
            <p className="text-xl text-blue-100/90 max-w-2xl mx-auto">
              A glimpse into the vibrant, enriching world of Modern Public School.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 30L720 50L1440 30V60H0V30Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-3 justify-center mb-12"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  active === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="break-inside-avoid rounded-2xl overflow-hidden group cursor-pointer relative"
                  onClick={() => setLightbox(img)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-108"
                    style={{ display: 'block' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div>
                      <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider">{img.cat}</span>
                      <p className="text-white font-semibold mt-1">{img.alt}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightbox.src} alt={lightbox.alt} className="w-full rounded-2xl shadow-2xl" />
              <div className="flex items-center justify-between mt-4">
                <p className="text-white font-medium">{lightbox.alt}</p>
                <button
                  onClick={() => setLightbox(null)}
                  className="px-5 py-2 bg-white/10 text-white rounded-full text-sm hover:bg-white/20 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
