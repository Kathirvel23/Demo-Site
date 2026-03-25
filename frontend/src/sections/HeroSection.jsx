import React from 'react'
import { Sparkles, Zap, Shield } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#14141f] to-[#0a0a0f]" />
      
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#d4af37]/3 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 animate-slide-up">
          <Sparkles className="w-4 h-4 text-[#d4af37]" />
          <span className="text-sm text-gray-300">Next-Generation Website Enhancement</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <span className="text-white">Upgrade Your Website into a</span>
          <br />
          <span className="gold-gradient">Smart AI System</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Transform your static website into an intelligent, interactive platform with 
          <span className="text-[#d4af37]"> CMS</span>, 
          <span className="text-[#d4af37]"> AI Chatbot</span>, and 
          <span className="text-[#d4af37]"> Analytics Dashboard</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <button 
            onClick={() => document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#f4e4bc] text-black font-semibold rounded-full hover:opacity-90 transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5" />
            Try Live Demo
          </button>
          <button 
            onClick={() => document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border border-[#d4af37]/50 text-white font-semibold rounded-full hover:bg-[#d4af37]/10 transition-all flex items-center justify-center gap-2"
          >
            <Shield className="w-5 h-5" />
            View Packages
          </button>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="text-center">
            <div className="text-4xl font-bold gold-gradient">99%</div>
            <div className="text-gray-500 text-sm mt-1">Customer Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold gold-gradient">24/7</div>
            <div className="text-gray-500 text-sm mt-1">AI Chat Support</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold gold-gradient">3x</div>
            <div className="text-gray-500 text-sm mt-1">More Leads Generated</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#d4af37]/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-[#d4af37] rounded-full" />
        </div>
      </div>
    </section>
  )
}
