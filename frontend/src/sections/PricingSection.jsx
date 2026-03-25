import React from 'react'
import { Check, Star } from 'lucide-react'

const plans = [
  {
    name: 'Basic',
    price: 99,
    description: 'Perfect for getting started',
    features: [
      'CMS Module',
      'Rule-Based Chatbot',
      'Basic Dashboard',
      '5 FAQ Items',
      'Email Support',
      'Basic Analytics'
    ],
    notIncluded: [
      'AI-Powered Responses',
      'Lead Capture',
      'Custom Branding',
      'API Access'
    ],
    popular: false
  },
  {
    name: 'Standard',
    price: 199,
    description: 'Best for growing businesses',
    features: [
      'Everything in Basic',
      'Dual Chatbot (FAQ + AI)',
      'Advanced Dashboard',
      'Unlimited FAQs',
      'Lead Capture',
      'Chat History',
      'Priority Support',
      'API Access'
    ],
    notIncluded: [
      'Full AI Automation'
    ],
    popular: true
  },
  {
    name: 'Premium',
    price: 399,
    description: 'For enterprise businesses',
    features: [
      'Everything in Standard',
      'Full AI Chatbot',
      'AI Content Generation',
      'Automation Features',
      'AI Insights',
      'Custom Training',
      'Dedicated Support',
      'White Label',
      'Advanced Security'
    ],
    notIncluded: [],
    popular: false
  }
]

export default function PricingSection() {
  return (
    <section id="pricing-section" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Simple, Transparent</span>
            <br />
            <span className="gold-gradient">Pricing</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose the plan that fits your needs. All prices are monthly, billed annually.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative glass-card rounded-3xl p-8 ${
                plan.popular 
                  ? 'border-[#d4af37] shadow-lg shadow-[#d4af37]/20' 
                  : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-gradient-to-r from-[#d4af37] to-[#f4e4bc] text-black px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold gold-gradient">${plan.price}</span>
                  <span className="text-gray-400">/month</span>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-sm font-semibold text-white mb-4">What's included:</h4>
                <ul className="space-y-3">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-300">
                      <Check className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-500">
                      <div className="w-5 h-5 rounded-full border border-gray-600 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-gray-600" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                className={`w-full py-4 rounded-xl font-semibold transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-[#d4af37] to-[#f4e4bc] text-black hover:opacity-90'
                    : 'border border-[#d4af37]/50 text-white hover:bg-[#d4af37]/10'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400">
            Need a custom solution? <button className="text-[#d4af37] hover:underline">Contact us</button> for enterprise pricing.
          </p>
        </div>
      </div>
    </section>
  )
}
