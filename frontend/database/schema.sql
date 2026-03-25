-- Smart Website Enhancement System Database Schema
-- MySQL with JSON support

CREATE DATABASE IF NOT EXISTS smart_website_demo;
USE smart_website_demo;

-- Users table (Admin accounts)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100),
    role ENUM('admin', 'manager', 'viewer') DEFAULT 'admin',
    plan_type ENUM('basic', 'standard', 'premium') DEFAULT 'basic',
    api_key TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Pages table (CMS content with JSON flexibility)
CREATE TABLE pages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    page_name VARCHAR(100) UNIQUE NOT NULL,
    title VARCHAR(255),
    content JSON,
    meta_data JSON,
    is_active BOOLEAN DEFAULT TRUE,
    updated_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
);

-- FAQ table (Rule-based chatbot)
CREATE TABLE faq (
    id INT PRIMARY KEY AUTO_INCREMENT,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    keywords JSON,
    category VARCHAR(100) DEFAULT 'general',
    priority INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    usage_count INT DEFAULT 0,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- -- Chat logs (JSON conversations)
-- CREATE TABLE chat_logs (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     session_id VARCHAR(100) NOT NULL,
--     visitor_id VARCHAR(100),
--     messages JSON NOT NULL,
--     source ENUM('faq', 'ai', 'mixed') DEFAULT 'faq',
--     plan_type ENUM('basic', 'standard', 'premium') DEFAULT 'basic',
--     lead_id INT,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE SET NULL,
--     INDEX idx_session (session_id),
--     INDEX idx_created (created_at)
-- );

-- Leads table (Captured user data)
CREATE TABLE leads (
    id INT PRIMARY KEY AUTO_INCREMENT,
    session_id VARCHAR(100),
    name VARCHAR(100),
    email VARCHAR(255),
    phone VARCHAR(50),
    company VARCHAR(255),
    interest VARCHAR(100),
    message TEXT,
    source VARCHAR(50),
    status ENUM('new', 'contacted', 'qualified', 'converted', 'lost') DEFAULT 'new',
    assigned_to INT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_email (email),
    INDEX idx_status (status)
);

-- Analytics events (Tracking data)
CREATE TABLE analytics_events (
    id INT PRIMARY KEY AUTO_INCREMENT,
    event_type VARCHAR(100) NOT NULL,
    event_data JSON,
    visitor_id VARCHAR(100),
    session_id VARCHAR(100),
    page_url VARCHAR(500),
    referrer VARCHAR(500),
    user_agent TEXT,
    ip_hash VARCHAR(64),
    country VARCHAR(50),
    city VARCHAR(100),
    device_type ENUM('desktop', 'mobile', 'tablet') DEFAULT 'desktop',
    browser VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_event_type (event_type),
    INDEX idx_created (created_at),
    INDEX idx_visitor (visitor_id)
);

-- Settings table (Configuration)
CREATE TABLE settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value JSON,
    group_name VARCHAR(50) DEFAULT 'general',
    updated_by INT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Products table (For demo e-commerce/gold shop)
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2),
    category VARCHAR(100),
    images JSON,
    stock INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    specifications JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default admin user (password: admin123)
INSERT INTO users (email, password_hash, name, role, plan_type) VALUES
('admin@demo.com', '$2y$10$abcdefghijklmnopqrstuvwxyz1234567890ABCDEFGHI', 'Demo Admin', 'admin', 'premium');

-- Insert default FAQ entries
INSERT INTO faq (question, answer, keywords, category, priority) VALUES
('Hello', 'Hi there! Welcome to our demo platform. How can I help you upgrade your website today?', '["hi", "hello", "hey", "greetings"]', 'greeting', 10),
('What services do you offer?', 'We offer website enhancement services including: 1) CMS Integration, 2) AI-Powered Chatbot, 3) Analytics Dashboard. Would you like to know more about any specific feature?', '["services", "offer", "features", "what do you"]', 'services', 5),
('How much does it cost?', 'We have 3 plans: Basic (CMS + Rule Chat), Standard (CMS + AI Chat), Premium (Full AI + Automation). Prices start from $99/month. Would you like to see our pricing details?', '["cost", "price", "pricing", "how much", "expensive"]', 'pricing', 5),
('Where are you located?', 'We are a global team working remotely! We serve clients worldwide. Contact us to discuss your project.', '["location", "where", "address", "office"]', 'contact', 3),
('How do I get started?', 'Simply click on "Get Started" button on our pricing section, or try our live demo to experience the features firsthand!', '["start", "begin", "get started", "how to"]', 'onboarding', 4),
('What is CMS?', 'CMS (Content Management System) allows you to manage your website content without coding. You can update text, images, banners, and offers easily!', '["cms", "content management", "manage content"]', 'services', 2),
('Can I try it for free?', 'Yes! Click on "Try Live Demo" to experience all features. We also offer a 14-day free trial on all plans.', '["free", "trial", "demo", "try"]', 'onboarding', 5);

-- Insert default page content
INSERT INTO pages (page_name, title, content, is_active) VALUES
('home', 'Smart Website Demo', '{"hero": {"title": "Upgrade Your Website into a Smart AI System", "subtitle": "Transform your static website into an intelligent, interactive platform", "cta_text": "Try Live Demo"}, "features": {"cms": "Manage your website without coding", "chatbot": "Automate customer interaction 24/7", "dashboard": "Track and improve your business"}, "banner": {"text": "Special Offer: 20% off for first 50 customers!", "show": true}}'),
('pricing', 'Our Packages', '{"basic": {"name": "Basic Plan", "price": 99, "features": ["CMS Module", "Rule-Based Chatbot", "Basic Dashboard"]}, "standard": {"name": "Standard Plan", "price": 199, "features": ["CMS Module", "Dual Chatbot", "Advanced Dashboard", "Lead Capture"]}, "premium": {"name": "Premium Plan", "price": 399, "features": ["Full AI Chatbot", "Automation", "AI Insights", "Priority Support"]}}');

-- Insert default settings
INSERT INTO settings (setting_key, setting_value, group_name) VALUES
('ai_config', '{"provider": "openai", "model": "gpt-3.5-turbo", "temperature": 0.7, "max_tokens": 500}', 'ai'),
('business_info', '{"name": "Smart Website Demo", "email": "contact@smartdemo.com", "phone": "+1 234 567 890", "address": "123 Tech Street, Digital City"}', 'business'),
('chatbot_config', '{"welcome_message": "Hi! Want to upgrade your website?", "theme": "dark", "position": "bottom-right"}', 'chatbot');
