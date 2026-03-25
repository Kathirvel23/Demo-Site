# Smart Website Enhancement Demo Platform

A premium, modern demo website showcasing a "before vs after" transformation of a normal website into an advanced, AI-enhanced system.

## Features

- **Hero Section**: Premium dark theme with gold accents
- **Before vs After**: Visual comparison of basic vs upgraded website
- **Interactive Demo**: 
  - CMS Demo with live preview
  - Dual-mode Chatbot (Rule-based + AI)
- **Dashboard Preview**: Analytics and insights display
- **Features Section**: Platform capabilities
- **Pricing Plans**: Basic, Standard, Premium tiers
- **Chat Widget**: Floating chatbot with typing indicator

## Tech Stack

- **Frontend**: React 18, Tailwind CSS, Lucide React
- **Backend**: PHP (Core)
- **Database**: MySQL
- **Build Tool**: Vite

## Project Structure

```
smart-website-demo/
├── backend/
│   ├── api/
│   │   ├── cms.php        # CMS content management
│   │   ├── chat.php        # Chat engine with dual mode
│   │   ├── dashboard.php   # Analytics and stats
│   │   ├── faq.php         # FAQ management
│   │   └── leads.php       # Lead capture
│   ├── config/
│   │   └── Database.php    # Database connection
│   └── api/
│       └── ApiHelper.php   # API utilities
├── database/
│   └── schema.sql          # Database schema
├── src/
│   ├── components/
│   │   └── ChatWidget.jsx  # Floating chatbot
│   ├── sections/
│   │   ├── HeroSection.jsx
│   │   ├── BeforeAfterSection.jsx
│   │   ├── DemoSection.jsx
│   │   ├── DashboardSection.jsx
│   │   ├── FeaturesSection.jsx
│   │   ├── PricingSection.jsx
│   │   └── CTASection.jsx
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Setup Instructions

### Frontend Setup

```bash
cd smart-website-demo
npm install
npm run dev
```

### Backend Setup

1. Import the database schema:
```bash
mysql -u root -p < database/schema.sql
```

2. Configure database connection in `backend/config/Database.php`

3. Host the `backend` folder on a PHP server (Apache/Nginx)

4. Update API URLs in your React app if needed

## API Endpoints

### CMS
- `GET /api/cms.php?page={name}` - Get page content
- `PUT /api/cms.php?page={name}` - Update page content

### Chat
- `POST /api/chat.php` - Send message
  - Body: `{ "message": "...", "mode": "faq|ai", "session_id": "..." }`
- `GET /api/chat.php?session_id={id}` - Get chat history

### Dashboard
- `GET /api/dashboard.php?type=overview` - Get analytics overview
- `POST /api/dashboard.php` - Track events

### Leads
- `GET /api/leads.php` - List all leads
- `POST /api/leads.php` - Create new lead

### FAQ
- `GET /api/faq.php` - List all FAQs
- `POST /api/faq.php` - Create FAQ
- `PUT /api/faq.php?id={id}` - Update FAQ
- `DELETE /api/faq.php?id={id}` - Delete FAQ

## Database Tables

- `users` - Admin accounts
- `pages` - CMS content (JSON format)
- `faq` - Rule-based chatbot responses
- `chat_logs` - Conversation history (JSON)
- `leads` - Captured user data
- `analytics_events` - Tracking data
- `settings` - Configuration
- `products` - Demo products

## Default Admin Credentials

- Email: admin@demo.com
- Password: admin123

## Business Plans

### Basic ($99/month)
- CMS Module
- Rule-Based Chatbot
- Basic Dashboard

### Standard ($199/month)
- CMS Module
- Dual Chatbot (FAQ + AI)
- Advanced Dashboard
- Lead Capture
- API Access

### Premium ($399/month)
- Full AI Chatbot
- AI Content Generation
- Automation Features
- AI Insights
- Dedicated Support
- White Label

## License

MIT License
