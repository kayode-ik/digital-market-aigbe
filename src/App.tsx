import Footer from './components/common/Footer'
import Navbar from './components/common/Navbar'
import BlogSection from './components/sections/BlogSection'
import GrowthSection from './components/sections/GrowthSection'
import HelpSection from './components/sections/HelpSection'
import Hero from './components/sections/Hero'
import LogoStrip from './components/sections/LogoStrip'
import ServicesSection from './components/sections/ServicesSection'
import SubscribeSection from './components/sections/SubscribeSection'

function App() {
  return (
    <div className="min-h-screen bg-primary-dark">
      <Navbar />
      <Hero />
      <LogoStrip />
      <ServicesSection />
      {/* <SocialGrowthSection /> */}
      <GrowthSection />
      <HelpSection />
      <BlogSection />
      <SubscribeSection />
      <Footer />
    </div>
  )
}

export default App