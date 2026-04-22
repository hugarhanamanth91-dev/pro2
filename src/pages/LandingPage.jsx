import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Clock, 
  BarChart3, 
  MessageSquare, 
  ArrowRight,
  ChevronRight,
  Github,
  Twitter,
  Linkedin
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card, { CardContent } from '../components/ui/Card';
import './LandingPage.css';

const LandingPage = () => {
  const features = [
    {
      icon: <ShieldCheck className="feature-icon" />,
      title: "Easy Submission",
      description: "Submit complaints securely with category-based filtering and file attachments."
    },
    {
      icon: <Clock className="feature-icon" />,
      title: "Real-time Tracking",
      description: "Monitor the status of your complaints from submission to final resolution."
    },
    {
      icon: <BarChart3 className="feature-icon" />,
      title: "Staff Response System",
      description: "Get direct feedback and updates from assigned faculty and staff members."
    },
    {
      icon: <MessageSquare className="feature-icon" />,
      title: "Direct Messaging",
      description: "Communicate directly with staff for clarifications and quick updates."
    }
  ];

  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="landing-navbar glass">
        <div className="navbar-content">
          <div className="logo">
            <ShieldCheck className="logo-icon" />
            <span>EduResolve</span>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <Link to="/login">
              <Button variant="primary" size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-grid">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-text"
          >
            <h1>Simplifying Student <br /><span className="text-gradient">Complaints Management</span></h1>
            <p>Empering students and staff with a streamlined, transparent, and efficient system to address campus concerns faster than ever.</p>
            <div className="hero-btns">
              <Link to="/login">
                <Button variant="primary" size="lg">
                  Get Started <ArrowRight className="ml-2" />
                </Button>
              </Link>
              <Button variant="secondary" size="lg">Learn More</Button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hero-image"
          >
             <div className="hero-blob"></div>
             <div className="mockup-card glass shadow-premium-lg">
                <div className="mockup-header">
                  <div className="dot red"></div>
                  <div className="dot yellow"></div>
                  <div className="dot green"></div>
                </div>
                <div className="mockup-body">
                   <div className="skeleton-line title"></div>
                   <div className="skeleton-line"></div>
                   <div className="skeleton-line short"></div>
                   <div className="skeleton-grid">
                      <div className="skeleton-box"></div>
                      <div className="skeleton-box"></div>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2>Powerful Features</h2>
          <p>Everything you need to manage and track campus issues efficiently.</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="feature-card-wrapper"
            >
              <Card className="feature-card">
                <CardContent>
                  <div className="icon-wrapper">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="how-it-works">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>A simple 3-step process to get your issues resolved.</p>
        </div>
        <div className="steps-container">
           {[
             { step: "01", title: "Submit Complaint", desc: "Student submits a detailed complaint with categories." },
             { step: "02", title: "Assignment", desc: "Admin assigns the issue to the relevant staff member." },
             { step: "03", title: "Resolution", desc: "Staff tracks and resolves the issue with real-time updates." }
           ].map((item, i) => (
             <div key={i} className="step-item">
                <div className="step-number">{item.step}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
                {i < 2 && <ChevronRight className="step-arrow" />}
             </div>
           ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-card glass shadow-premium-lg">
          <h2>Ready to transform your campus?</h2>
          <p>Join hundreds of institutions using EduResolve for better student satisfaction.</p>
          <Link to="/login">
            <Button variant="primary" size="lg">Join Now</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-grid">
          <div className="footer-info">
            <div className="logo">
              <ShieldCheck className="logo-icon" />
              <span>EduResolve</span>
            </div>
            <p>Making campus communication seamless and transparent for everyone.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Documentation</a>
          </div>
          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <Github />
              <Twitter />
              <Linkedin />
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 EduResolve. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
