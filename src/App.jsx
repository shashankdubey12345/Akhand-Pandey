import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';

// Core Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import PracticeAreas from './pages/PracticeAreas';
import Consultation from './pages/Consultation';
import ClientPortal from './pages/ClientPortal';
import Resources from './pages/Resources';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

export default function App() {
  const [lang, setLang] = useState('en'); // Global language selector 'en' or 'hi'
  const [theme, setTheme] = useState('dark'); // Global theme state 'dark' or 'light'

  // Sync theme with HTML elements class list
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <Router>
      <div 
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          backgroundColor: 'var(--bg-primary)',
          color: 'var(--color-text-main)'
        }}
      >
        {/* Dynamic Responsive Navbar */}
        <Navbar 
          lang={lang} 
          setLang={setLang} 
          theme={theme} 
          toggleTheme={toggleTheme} 
        />

        {/* Dynamic Pages Area */}
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/about" element={<About lang={lang} />} />
            <Route path="/practice-areas" element={<PracticeAreas lang={lang} />} />
            <Route path="/consultation" element={<Consultation lang={lang} />} />
            <Route path="/client-portal" element={<ClientPortal lang={lang} />} />
            <Route path="/resources" element={<Resources lang={lang} />} />
            <Route path="/blog" element={<Blog lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
          </Routes>
        </main>

        {/* Global Compliance Footer */}
        <Footer lang={lang} />

        {/* Floating Interactive AI legal guide */}
        <AIChatbot lang={lang} />

        {/* Floating WhatsApp Action Button */}
        <a 
          href="https://wa.me/919999988888" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="whatsapp-float"
          title="Connect on WhatsApp"
        >
          <MessageSquare size={24} fill="currentColor" />
        </a>
      </div>
    </Router>
  );
}
