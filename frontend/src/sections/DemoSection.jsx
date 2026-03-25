import React, { useState } from 'react'
import { Settings, Bot, Layout, Save, RefreshCw } from 'lucide-react'

const defaultContent = {
  heroTitle: 'Welcome to Our Premium Store',
  heroSubtitle: 'Discover the finest collection of luxury items',
  bannerText: 'Limited Time Offer: Get 20% Off Today!',
  featuredTitle: 'Featured Products',
  footerText: 'Your Trusted Partner Since 2020'
}

export default function DemoSection() {
  const [activeTab, setActiveTab] = useState('cms')
  const [content, setContent] = useState(defaultContent)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const tabs = [
    { id: 'cms', label: 'CMS Demo', icon: Settings },
    { id: 'chat', label: 'Chatbot Demo', icon: Bot },
  ]

  return (
    <section id="demo-section" className="py-24 px-6 bg-gradient-to-b from-[#0a0a0f] to-[#0f0f18]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gold-gradient">Interactive Demo</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Experience the power of our platform in real-time
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${
                activeTab === tab.id
                  ? 'bg-[#d4af37] text-black font-semibold'
                  : 'glass-card text-gray-300 hover:text-white'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* CMS Demo */}
        {activeTab === 'cms' && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Editor Panel */}
            <div className="glass-card rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#d4af37]/20 rounded-xl flex items-center justify-center">
                  <Layout className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Content Editor</h3>
                  <p className="text-gray-400 text-sm">Update your website content instantly</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Hero Title</label>
                  <input
                    type="text"
                    value={content.heroTitle}
                    onChange={e => setContent({ ...content, heroTitle: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Hero Subtitle</label>
                  <input
                    type="text"
                    value={content.heroSubtitle}
                    onChange={e => setContent({ ...content, heroSubtitle: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Banner Text</label>
                  <input
                    type="text"
                    value={content.bannerText}
                    onChange={e => setContent({ ...content, bannerText: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Featured Title</label>
                  <input
                    type="text"
                    value={content.featuredTitle}
                    onChange={e => setContent({ ...content, featuredTitle: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none transition-colors"
                  />
                </div>

                <button
                  onClick={handleSave}
                  className="w-full py-4 bg-gradient-to-r from-[#d4af37] to-[#f4e4bc] text-black font-semibold rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2"
                >
                  {saved ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Saved!
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Preview Panel */}
            <div className="glass-card rounded-3xl overflow-hidden">
              <div className="bg-[#1a1a24] px-6 py-3 border-b border-[#2a2a3a] flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-gray-500 text-sm ml-4">Live Preview</span>
              </div>
              
              <div className="p-8 bg-gradient-to-br from-[#1e1e2e] to-[#252538] min-h-[500px]">
                <div className="bg-[#d4af37]/20 rounded-xl p-4 mb-6 text-center">
                  <p className="text-[#d4af37] font-medium">{content.bannerText}</p>
                </div>

                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-white mb-3">{content.heroTitle}</h2>
                  <p className="text-gray-400">{content.heroSubtitle}</p>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {['Product 1', 'Product 2', 'Product 3'].map((item, i) => (
                    <div key={i} className="bg-[#1a1a24] rounded-xl p-4 text-center">
                      <div className="w-full h-20 bg-[#2a2a3a] rounded-lg mb-2" />
                      <p className="text-sm text-gray-300">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-4">{content.featuredTitle}</h3>
                  <div className="flex justify-center gap-4 text-sm text-gray-400">
                    <span>© {content.footerText}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Chatbot Demo */}
        {activeTab === 'chat' && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="glass-card rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#d4af37]/20 rounded-xl flex items-center justify-center">
                  <Bot className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Chatbot Modes</h3>
                  <p className="text-gray-400 text-sm">Try our dual-mode chatbot system</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-[#1a1a24] rounded-xl p-4 border border-[#2a2a3a]">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-lg">📋</span>
                    <span className="font-semibold text-white">Rule-Based Mode</span>
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">Basic</span>
                  </div>
                  <p className="text-gray-400 text-sm">Fast responses for common questions like greetings, contact info, and FAQs</p>
                </div>

                <div className="bg-[#1a1a24] rounded-xl p-4 border border-[#d4af37]/30">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-lg">🤖</span>
                    <span className="font-semibold text-white">AI-Powered Mode</span>
                    <span className="text-xs bg-[#d4af37]/20 text-[#d4af37] px-2 py-1 rounded-full">Premium</span>
                  </div>
                  <p className="text-gray-400 text-sm">Handles complex queries using AI with your business context</p>
                </div>

                <div className="bg-gradient-to-r from-[#d4af37]/10 to-transparent rounded-xl p-4 border border-[#d4af37]/20">
                  <h4 className="font-semibold text-white mb-2">Try these queries:</h4>
                  <ul className="text-gray-400 text-sm space-y-1">
                    <li>• "Hello" or "Hi" - Greeting</li>
                    <li>• "What services do you offer?"</li>
                    <li>• "How much does it cost?"</li>
                    <li>• Any other question - AI Mode</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden">
              <div className="bg-[#1a1a24] px-6 py-4 border-b border-[#2a2a3a]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#d4af37] to-[#f4e4bc] rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Smart Assistant</h4>
                    <p className="text-xs text-green-400">Online</p>
                  </div>
                </div>
              </div>

              <div className="p-6 h-80 bg-[#0f0f18]">
                <div className="flex gap-3 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#d4af37] to-[#f4e4bc] rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-black" />
                  </div>
                  <div className="bg-[#1a1a24] rounded-2xl rounded-tl-none px-4 py-3 max-w-[80%]">
                    <p className="text-white text-sm">Hi there! 👋 Want to upgrade your website? Try typing "Hello" for a quick response, or ask me anything!</p>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-[#2a2a3a]">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-3 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none"
                  />
                  <button className="px-6 py-3 bg-[#d4af37] text-black font-semibold rounded-xl hover:opacity-90 transition-all">
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
