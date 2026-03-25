import React from 'react'
import { Settings, Bot, BarChart3, Shield, Zap, Globe } from 'lucide-react'

const features = [
  {
    icon: Settings,
    title: 'Powerful CMS',
    description: 'Manage all your website content without writing a single line of code. Update text, images, banners, and offers instantly.',
    color: '#d4af37'
  },
  {
    icon: Bot,
    title: 'AI Chatbot',
    description: 'Automate customer interactions 24/7 with our intelligent chatbot. Handle FAQs, capture leads, and provide instant support.',
    color: '#6366f1'
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Track visitors, monitor chatbot performance, and gain actionable insights to grow your business.',
    color: '#22c55e'
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level encryption and security measures to protect your data and your customers\' information.',
    color: '#f59e0b'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized for speed with global CDN support. Your website stays fast no matter where your visitors are.',
    color: '#ef4444'
  },
  {
    icon: Globe,
    title: 'Easy Integration',
    description: 'Simply add a script tag to your existing website. No rebuild required. Works with any platform.',
    color: '#06b6d4'
  },
]

export default function FeaturesSection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#0f0f18] to-[#0a0a0f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Everything You Need to</span>
            <br />
            <span className="gold-gradient">Upgrade Your Website</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our platform provides all the tools you need to transform your static website into a powerful, intelligent system
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div 
              key={i} 
              className="group glass-card rounded-3xl p-8 hover:border-[#d4af37]/30 transition-all duration-300"
            >
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: `${feature.color}20` }}
              >
                <feature.icon className="w-7 h-7" style={{ color: feature.color }} />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
