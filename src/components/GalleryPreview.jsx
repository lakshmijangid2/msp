import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'

const images = [
  { src: 'https://i.pinimg.com/originals/6f/9e/76/6f9e7662f9c71d63c88d5b27f097d165.png?nii=t', alt: 'Students learning' },
  { src: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&q=80', alt: 'Science lab' },
  { src: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80', alt: 'Library' },
  { src: 'https://images.adsttc.com/media/images/5e26/6606/3312/fdd3/4d00/06ba/newsletter/%E5%9B%BE2_%E5%A4%A7%E6%A0%91%E4%B8%8E%E5%AD%A9%E5%AD%90%E4%BB%AC%E5%92%8C%E8%B0%90%E5%85%B1%E5%A4%84.jpg?1579574781', alt: 'Sports day' },
  { src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80', alt: 'Classroom activity' },
  { src: 'https://educationsnapshots.com/wp-content/uploads/sites/4/2018/11/campus-international-school-cleveland-5.jpg', alt: 'School event' },
]

export default function GalleryPreview() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-violet-100 text-violet-700 text-sm font-semibold mb-4">
              Campus Life
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900">
              Life at <span className="text-gradient">MPS</span>
            </h2>
          </div>
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition-colors"
          >
            View All Photos <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${i === 0 ? 'md:row-span-2' : ''}`}
            >
              <div className={`w-full ${i === 0 ? 'h-64 md:h-full min-h-[340px]' : 'h-44 sm:h-52'}`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-sm font-medium">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
