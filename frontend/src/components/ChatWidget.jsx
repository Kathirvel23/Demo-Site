import React, { useState, useRef, useEffect } from 'react'
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react'

const initialMessages = [
  { role: 'bot', content: 'Hi there! 👋 Welcome to Smart Website Demo. How can I help you upgrade your website today?' }
]

const quickReplies = [
  'What services do you offer?',
  'How much does it cost?',
  'How do I get started?'
]

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [chatMode, setChatMode] = useState('faq')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      const botResponse = { role: 'bot', content: getBotResponse(input) }
      setMessages(prev => [...prev, botResponse])
    }, 1500)
  }

  const getBotResponse = (userInput) => {
    const input = userInput.toLowerCase()

    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return 'Hello! Great to meet you! 😊 I\'m here to help you understand how our platform can transform your website. Would you like to know about our features, pricing, or try our live demo?'
    }
    
    if (input.includes('service') || input.includes('feature') || input.includes('offer')) {
      return 'We offer three main services:\n\n1️⃣ **CMS Module** - Manage your website content without coding\n2️⃣ **AI Chatbot** - 24/7 automated customer support\n3️⃣ **Analytics Dashboard** - Track visitors and insights\n\nWhich one interests you most?'
    }

    if (input.includes('price') || input.includes('cost') || input.includes('pricing')) {
      return 'We have flexible pricing plans:\n\n💰 **Basic** - $99/month\n💰 **Standard** - $199/month  \n💰 **Premium** - $399/month\n\nAll plans include a 14-day free trial. Would you like more details on any specific plan?'
    }

    if (input.includes('start') || input.includes('begin') || input.includes('get started')) {
      return 'That\'s exciting! 🚀 To get started, you can:\n\n1. Click "Try Live Demo" on our website\n2. Choose a plan that fits your needs\n3. Add our script to your existing website\n\nIt\'s that simple! Would you like to schedule a demo call with our team?'
    }

    if (input.includes('contact') || input.includes('email') || input.includes('phone')) {
      return 'You can reach us at:\n\n📧 contact@smartdemo.com\n📞 +1 234 567 890\n🌍 We\'re a global team serving clients worldwide!\n\nOr simply type your question here and I\'ll help you right away.'
    }

    if (chatMode === 'ai') {
      return 'That\'s a great question! Our AI-powered chatbot can help with complex queries by understanding context and providing personalized responses. In premium mode, it uses your CMS content to give accurate, business-specific answers. Would you like to learn more about our premium features?'
    }

    return 'I\'m not sure I understand that query. Could you try asking about:\n\n• Our services and features\n• Pricing information\n• How to get started\n• Contact information\n\nOr try our AI mode for more complex questions!'
  }

  const handleQuickReply = (text) => {
    setInput(text)
    setMessages(prev => [...prev, { role: 'user', content: text }])
    setIsTyping(true)
    
    setTimeout(() => {
      setIsTyping(false)
      const botResponse = { role: 'bot', content: getBotResponse(text) }
      setMessages(prev => [...prev, botResponse])
    }, 1500)
  }

  return (
    <div className="chat-widget">
      {isOpen && (
        <div className="chat-window animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1a1a24] to-[#252535] px-6 py-4 border-b border-[#2a2a3a]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#d4af37] to-[#f4e4bc] rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Smart Assistant</h4>
                  <p className="text-xs text-green-400">Online • Ready to help</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-[#2a2a3a] flex items-center justify-center hover:bg-[#3a3a4a] transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            {/* Mode Toggle */}
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => setChatMode('faq')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  chatMode === 'faq' 
                    ? 'bg-[#d4af37] text-black' 
                    : 'bg-[#2a2a3a] text-gray-400 hover:text-white'
                }`}
              >
                FAQ Mode
              </button>
              <button
                onClick={() => setChatMode('ai')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1 ${
                  chatMode === 'ai' 
                    ? 'bg-[#d4af37] text-black' 
                    : 'bg-[#2a2a3a] text-gray-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                AI Mode
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="p-4 h-96 overflow-y-auto scrollbar-hide bg-[#0f0f18]">
            {messages.map((msg, i) => (
              <div 
                key={i} 
                className={`flex gap-3 mb-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                {msg.role === 'bot' && (
                  <div className="w-8 h-8 bg-gradient-to-br from-[#d4af37] to-[#f4e4bc] rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-black" />
                  </div>
                )}
                <div 
                  className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-[#d4af37] text-black rounded-tr-none'
                      : 'bg-[#1a1a24] text-white rounded-tl-none'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{msg.content}</p>
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 bg-[#2a2a3a] rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#d4af37] to-[#f4e4bc] rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-black" />
                </div>
                <div className="bg-[#1a1a24] px-4 py-3 rounded-2xl rounded-tl-none">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 bg-[#0f0f18]">
              <p className="text-xs text-gray-500 mb-2">Quick replies:</p>
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((reply, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickReply(reply)}
                    className="text-xs px-3 py-1.5 bg-[#1a1a24] border border-[#2a2a3a] rounded-full text-gray-300 hover:text-white hover:border-[#d4af37]/50 transition-all"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-[#2a2a3a] bg-[#1a1a24]">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 bg-[#0f0f18] border border-[#2a2a3a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none transition-colors"
              />
              <button
                onClick={handleSend}
                className="px-4 py-3 bg-gradient-to-r from-[#d4af37] to-[#f4e4bc] rounded-xl hover:opacity-90 transition-all"
              >
                <Send className="w-5 h-5 text-black" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bubble Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="chat-bubble animate-pulse-gold"
      >
        {isOpen ? (
          <X className="w-7 h-7 text-black" />
        ) : (
          <MessageSquare className="w-7 h-7 text-black" />
        )}
      </button>
    </div>
  )
}
