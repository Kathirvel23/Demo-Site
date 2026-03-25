import React from 'react'
import { X, Check } from 'lucide-react'

export default function BeforeAfterSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Before vs </span>
            <span className="gold-gradient">After</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            See the transformation from a basic static website to an intelligent, 
            interactive platform
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Before Card */}
          <div className="glass-card rounded-3xl overflow-hidden">
            <div className="bg-red-500/10 px-6 py-3 border-b border-red-500/20">
              <span className="text-red-400 font-semibold">Before: Basic Website</span>
            </div>
            <div className="p-8">
              <div className="bg-[#1a1a24] rounded-xl p-6 mb-6">
                <div className="h-8 bg-gray-700 rounded w-3/4 mb-4" />
                <div className="h-4 bg-gray-800 rounded w-full mb-2" />
                <div className="h-4 bg-gray-800 rounded w-5/6 mb-2" />
                <div className="h-4 bg-gray-800 rounded w-4/6" />
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-500">
                  <X className="w-5 h-5 text-red-400" />
                  <span>Static content, no updates</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500">
                  <X className="w-5 h-5 text-red-400" />
                  <span>No customer interaction</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500">
                  <X className="w-5 h-5 text-red-400" />
                  <span>No analytics or insights</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500">
                  <X className="w-5 h-5 text-red-400" />
                  <span>Manual lead management</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500">
                  <X className="w-5 h-5 text-red-400" />
                  <span>Limited customer support</span>
                </div>
              </div>
            </div>
          </div>

          {/* After Card */}
          <div className="glass-card rounded-3xl overflow-hidden border-[#d4af37]/30">
            <div className="bg-[#d4af37]/10 px-6 py-3 border-b border-[#d4af37]/30">
              <span className="text-[#d4af37] font-semibold">After: Smart AI Website</span>
            </div>
            <div className="p-8">
              <div className="bg-gradient-to-br from-[#1a1a24] to-[#252535] rounded-xl p-6 mb-6 relative overflow-hidden">
                <div className="absolute top-2 right-2 w-12 h-12 bg-[#d4af37]/20 rounded-full flex items-center justify-center animate-pulse-gold">
                  <span className="text-lg">🤖</span>
                </div>
                <div className="h-8 bg-gradient-to-r from-[#d4af37]/50 to-transparent rounded w-3/4 mb-4" />
                <div className="h-4 bg-white/10 rounded w-full mb-2" />
                <div className="h-4 bg-white/10 rounded w-5/6 mb-2" />
                <div className="h-4 bg-white/10 rounded w-4/6" />
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#d4af37]" />
                  <span>Dynamic CMS, instant updates</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#d4af37]" />
                  <span>AI-powered chatbot 24/7</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#d4af37]" />
                  <span>Real-time analytics dashboard</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#d4af37]" />
                  <span>Automated lead capture</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#d4af37]" />
                  <span>AI insights & recommendations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
