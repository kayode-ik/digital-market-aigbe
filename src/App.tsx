import Footer from './components/common/Footer'
import Navbar from './components/common/Navbar'
import BlogSection from './components/sections/BlogSection'
import HelpSection from './components/sections/HelpSection'
import Hero from './components/sections/Hero'
import LogoStrip from './components/sections/LogoStrip'
import ServicesSection from './components/sections/ServicesSection'
import SocialGrowthSection from './components/sections/socialGrowthSection'
import SubscribeSection from './components/sections/SubscribeSection'

function App() {
  return (
    <div className="min-h-screen bg-primary-dark">
      <Navbar />
      <Hero />
      <LogoStrip />
      <ServicesSection />
      <SocialGrowthSection />
      <HelpSection />
      <BlogSection />
      <SubscribeSection />
      <Footer />
    </div>
  )
}

export default App