import React from 'react'
import HeroSection from './sections/HeroSection'
import BeforeAfterSection from './sections/BeforeAfterSection'
import DemoSection from './sections/DemoSection'
import DashboardSection from './sections/DashboardSection'
import FeaturesSection from './sections/FeaturesSection'
import PricingSection from './sections/PricingSection'
import CTASection from './sections/CTASection'
import ChatWidget from './components/ChatWidget'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <HeroSection />
      <BeforeAfterSection />
      <DemoSection />
      <DashboardSection />
      <FeaturesSection />
      <PricingSection />
      <CTASection />
      <ChatWidget />
    </div>
  )
}
