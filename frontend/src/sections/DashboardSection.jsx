import React from 'react'
import { Users, MessageSquare, Target, TrendingUp, Eye, MousePointer } from 'lucide-react'

const stats = [
  { label: 'Total Visitors', value: '12,847', change: '+12%', icon: Users, color: '#d4af37' },
  { label: 'Chat Interactions', value: '3,421', change: '+8%', icon: MessageSquare, color: '#6366f1' },
  { label: 'Leads Captured', value: '1,284', change: '+23%', icon: Target, color: '#22c55e' },
  { label: 'Conversion Rate', value: '9.9%', change: '+5%', icon: TrendingUp, color: '#f59e0b' },
]

const topQueries = [
  { query: 'Pricing information', count: 423 },
  { query: 'How to get started', count: 312 },
  { query: 'Service features', count: 287 },
  { query: 'Contact information', count: 198 },
  { query: 'Demo request', count: 156 },
]

const recentActivity = [
  { type: 'chat', message: 'New AI chat session started', time: '2 min ago' },
  { type: 'lead', message: 'New lead captured: john@example.com', time: '5 min ago' },
  { type: 'faq', message: 'FAQ "Pricing" was viewed 45 times', time: '12 min ago' },
  { type: 'visit', message: 'New visitor from United States', time: '15 min ago' },
]

export default function DashboardSection() {
  return (
    <section id="dashboard-section" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gold-gradient">Smart Dashboard</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Track your website performance, analyze customer behavior, and optimize your business
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
                <span className="text-green-400 text-sm font-medium">{stat.change}</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Chart Placeholder */}
          <div className="lg:col-span-2 glass-card rounded-3xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Visitor Analytics</h3>
              <select className="bg-[#1a1a24] border border-[#2a2a3a] rounded-lg px-3 py-2 text-white text-sm">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
            </div>
            
            <div className="h-64 flex items-end justify-between gap-2 px-4">
              {[65, 45, 78, 52, 89, 94, 71].map((value, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full bg-gradient-to-t from-[#d4af37]/20 to-[#d4af37] rounded-t-lg transition-all hover:from-[#d4af37]/30 hover:to-[#d4af37]"
                    style={{ height: `${value}%` }}
                  />
                  <span className="text-xs text-gray-500">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Queries */}
          <div className="glass-card rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-5 h-5 text-[#d4af37]" />
              <h3 className="text-xl font-bold text-white">Top Queries</h3>
            </div>
            
            <div className="space-y-4">
              {topQueries.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[#d4af37] font-bold text-sm w-6">{i + 1}</span>
                  <div className="flex-1">
                    <p className="text-white text-sm">{item.query}</p>
                    <div className="mt-1 h-1.5 bg-[#1a1a24] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#d4af37] to-[#f4e4bc] rounded-full"
                        style={{ width: `${(item.count / topQueries[0].count) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-gray-400 text-sm">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 glass-card rounded-3xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className="bg-[#1a1a24] rounded-xl p-4 flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  activity.type === 'chat' ? 'bg-blue-500/20' :
                  activity.type === 'lead' ? 'bg-green-500/20' :
                  activity.type === 'faq' ? 'bg-purple-500/20' :
                  'bg-[#d4af37]/20'
                }`}>
                  {activity.type === 'chat' && <MessageSquare className="w-5 h-5 text-blue-400" />}
                  {activity.type === 'lead' && <Target className="w-5 h-5 text-green-400" />}
                  {activity.type === 'faq' && <TrendingUp className="w-5 h-5 text-purple-400" />}
                  {activity.type === 'visit' && <Eye className="w-5 h-5 text-[#d4af37]" />}
                </div>
                <div>
                  <p className="text-white text-sm">{activity.message}</p>
                  <p className="text-gray-500 text-xs mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
