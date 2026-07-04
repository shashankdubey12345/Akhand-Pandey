import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, PhoneCall, Sun, Moon } from 'lucide-react';
import Logo from './Logo';
import { translations } from '../data/translations';

export default function Navbar({ lang, setLang, theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const t = translations[lang];

  const navLinks = [
    { path: '/', label: t.navHome },
    { path: '/about', label: t.navAbout },
    { path: '/practice-areas', label: t.navPractice },
    { path: '/consultation', label: t.navPrimaryCTA },
    { path: '/client-portal', label: t.navPortal },
    { path: '/resources', label: t.navResources },
    { path: '/blog', label: t.navBlog },
    { path: '/contact', label: t.navContact }
  ];

  const handleLanguageToggle = () => {
    setLang(lang === 'en' ? 'hi' : 'en');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backgroundColor: theme === 'dark' ? 'rgba(10, 10, 10, 0.95)' : 'rgba(251, 251, 251, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--color-border)',
      height: 'var(--header-height)',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Branding Logo */}
        <Link to="/" onClick={() => setIsOpen(false)}>
          <Logo variant="horizontal" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }} className="desktop-nav">
          <ul style={{
            display: 'flex',
            listStyle: 'none',
            gap: '18px',
            margin: 0,
            padding: 0
          }}>
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '11.5px',
                    fontWeight: 650,
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    color: isActive(link.path) ? 'var(--color-gold)' : 'var(--color-text-main)',
                    borderBottom: isActive(link.path) ? '2px solid var(--color-gold)' : '2px solid transparent',
                    paddingBottom: '4px',
                    paddingTop: '4px'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive(link.path)) e.target.style.color = 'var(--color-gold)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(link.path)) e.target.style.color = 'var(--color-text-main)';
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div style={{
            height: '16px',
            width: '1px',
            backgroundColor: 'var(--color-border)',
            margin: '0 4px'
          }}></div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            style={{
              background: 'none',
              border: `1px solid var(--color-border)`,
              color: 'var(--color-gold)',
              padding: '6px 10px',
              borderRadius: '3px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-gold)';
              e.currentTarget.style.backgroundColor = 'var(--color-gold-glow)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-border)';
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
          </button>

          {/* Language Switcher */}
          <button
            onClick={handleLanguageToggle}
            style={{
              background: 'none',
              border: `1px solid var(--color-border)`,
              color: 'var(--color-gold)',
              padding: '6px 12px',
              borderRadius: '3px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              fontWeight: 650,
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-gold)';
              e.currentTarget.style.backgroundColor = 'var(--color-gold-glow)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-border)';
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            title={lang === 'en' ? 'Toggle Hindi Language' : 'Toggle English Language'}
          >
            <Globe size={13} />
            {lang === 'en' ? 'हिन्दी' : 'EN'}
          </button>

          {/* Emergency Call Button */}
          <a
            href="tel:+919999988888"
            style={{
              padding: '8px 12px',
              backgroundColor: '#8b0000',
              border: '1px solid #ff3333',
              borderRadius: '3px',
              fontSize: '10.5px',
              fontWeight: 650,
              letterSpacing: '1px',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              textTransform: 'uppercase'
            }}
            onMouseEnter={(e) => { e.target.style.backgroundColor = '#ff0000'; }}
            onMouseLeave={(e) => { e.target.style.backgroundColor = '#8b0000'; }}
          >
            <PhoneCall size={11} />
            {t.emergencyCall.split(': ')[1]}
          </a>
        </nav>

        {/* Mobile Navigation Drawer Toggle */}
        <button
          className="mobile-nav-toggle"
          onClick={() => setIsOpen(!isOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-text-main)',
            cursor: 'pointer',
            padding: '4px'
          }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          top: 'var(--header-height)',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: theme === 'dark' ? 'rgba(10, 10, 10, 0.98)' : 'rgba(251, 251, 251, 0.98)',
          zIndex: 99,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
          animation: 'fadeIn 0.3s ease'
        }}>
          <ul style={{
            listStyle: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            textAlign: 'center',
            margin: '0 0 24px 0',
            padding: 0
          }}>
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '18px',
                    letterSpacing: '1px',
                    color: isActive(link.path) ? 'var(--color-gold)' : 'var(--color-text-main)',
                    display: 'block',
                    padding: '6px'
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            width: '100%',
            maxWidth: '280px'
          }}>
            {/* Mobile Theme Switcher */}
            <button
              onClick={() => {
                toggleTheme();
                setIsOpen(false);
              }}
              style={{
                background: 'none',
                border: '1px solid var(--color-gold)',
                color: 'var(--color-gold)',
                padding: '12px',
                borderRadius: '4px',
                fontSize: '13px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                cursor: 'pointer'
              }}
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>

            {/* Mobile Language SWITCHER */}
            <button
              onClick={() => {
                handleLanguageToggle();
                setIsOpen(false);
              }}
              style={{
                background: 'none',
                border: '1px solid var(--color-gold)',
                color: 'var(--color-gold)',
                padding: '12px',
                borderRadius: '4px',
                fontSize: '13px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                cursor: 'pointer'
              }}
            >
              <Globe size={14} />
              {lang === 'en' ? 'हिन्दी (Hindi)' : 'English'}
            </button>

            {/* Mobile Emergency Call */}
            <a
              href="tel:+919999988888"
              style={{
                padding: '12px',
                backgroundColor: '#8b0000',
                border: '1px solid #ff3333',
                borderRadius: '4px',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              <PhoneCall size={14} />
              {t.emergencyCall}
            </a>
          </div>
        </div>
      )}

      {/* Extra CSS for Navbar desktop hiding */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 992px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-nav-toggle {
            display: block !important;
          }
        }
      `}} />
    </header>
  );
}
