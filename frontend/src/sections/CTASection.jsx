import React from 'react'
import { Rocket, Mail, Phone, MapPin } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#0a0a0f] to-[#0f0f18]">
      <div className="max-w-4xl mx-auto">
        <div className="glass-card rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/5 to-transparent" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4af37]/10 mb-6">
              <Rocket className="w-5 h-5 text-[#d4af37]" />
              <span className="text-[#d4af37] font-medium">Ready to Transform Your Website?</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Start Your Journey Today
            </h2>
            
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses already using our platform to enhance their websites and grow their business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#f4e4bc] text-black font-semibold rounded-full hover:opacity-90 transition-all hover:scale-105">
                Start Free Trial
              </button>
              <button className="px-8 py-4 border border-[#d4af37]/50 text-white font-semibold rounded-full hover:bg-[#d4af37]/10 transition-all">
                Schedule Demo
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-xl mx-auto">
              <div className="flex items-center justify-center gap-2 text-gray-400">
                <Mail className="w-5 h-5 text-[#d4af37]" />
                <span className="text-sm">contact@smartdemo.com</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-400">
                <Phone className="w-5 h-5 text-[#d4af37]" />
                <span className="text-sm">+1 234 567 890</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-400">
                <MapPin className="w-5 h-5 text-[#d4af37]" />
                <span className="text-sm">Global Team</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-24 pt-8 border-t border-[#2a2a3a]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#d4af37] to-[#f4e4bc] rounded-lg" />
            <span className="text-white font-bold">Smart Website Demo</span>
          </div>
          
          <p className="text-gray-500 text-sm">
            © 2024 Smart Website Demo. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-400">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Service</button>
            <button className="hover:text-white transition-colors">Contact</button>
          </div>
        </div>
      </div>
    </section>
  )
}
