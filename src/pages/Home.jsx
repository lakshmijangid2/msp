import Hero from '../components/Hero'
import SchoolHighlights from '../components/SchoolHighlights'
import AboutPreview from '../components/AboutPreview'
import AcademicsSection from '../components/AcademicsSection'
import FacilitiesSection from '../components/FacilitiesSection'
import GalleryPreview from '../components/GalleryPreview'
import Testimonials from '../components/Testimonials'
import CallToAction from '../components/CallToAction'

export default function Home() {
  return (
    <>
      <Hero />
      <SchoolHighlights />
      <AboutPreview />
      <AcademicsSection />
      <FacilitiesSection />
      <GalleryPreview />
      <Testimonials />
      <CallToAction />
    </>
  )
}
