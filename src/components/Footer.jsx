import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Calendar, MessageSquare } from 'lucide-react';
import Logo from './Logo';
import { translations } from '../data/translations';

export default function Footer({ lang }) {
  const t = translations[lang];

  return (
    <footer style={{
      backgroundColor: '#050505',
      borderTop: '1px solid var(--color-border)',
      paddingTop: '80px',
      paddingBottom: '40px',
      color: 'var(--color-text-muted)',
      fontFamily: 'var(--font-body)',
      fontSize: '14px'
    }}>
      <div className="container">
        
        {/* Footer Top Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '60px'
        }}>
          {/* Logo & Intro column */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <Logo variant="horizontal" style={{ marginBottom: '16px' }} />
            <p style={{
              marginTop: '16px',
              fontSize: '13px',
              lineHeight: '1.6',
              color: 'var(--color-text-muted)'
            }}>
              APA Consortium is a premium law chamber led by Advocate Akhand Pandey, offering authoritative and strategized counsel across Trial Court trials and High Court appeals.
            </p>
            <div style={{
              display: 'flex',
              gap: '12px',
              marginTop: '20px'
            }}>
              <a
                href="https://wa.me/919999988888"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '3px',
                  backgroundColor: '#161616',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-gold)',
                  transition: 'var(--transition-fast)'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-gold)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; }}
              >
                <MessageSquare size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 style={{
              color: 'var(--color-text-main)',
              fontFamily: 'var(--font-heading)',
              fontSize: '18px',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '24px',
              position: 'relative',
              paddingBottom: '8px'
            }}>
              {t.navPractice}
              <span style={{
                position: 'absolute',
                left: 0,
                bottom: 0,
                width: '30px',
                height: '1px',
                backgroundColor: 'var(--color-gold)'
              }}></span>
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>
                <Link to="/practice-areas" style={{ transition: '0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>
                  {t.criminalTitle}
                </Link>
              </li>
              <li>
                <Link to="/practice-areas" style={{ transition: '0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>
                  {t.bailTitle}
                </Link>
              </li>
              <li>
                <Link to="/practice-areas" style={{ transition: '0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>
                  {t.familyTitle}
                </Link>
              </li>
              <li>
                <Link to="/practice-areas" style={{ transition: '0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>
                  {t.civilTitle}
                </Link>
              </li>
            </ul>
          </div>

          {/* Site Pages Column */}
          <div>
            <h4 style={{
              color: 'var(--color-text-main)',
              fontFamily: 'var(--font-heading)',
              fontSize: '18px',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '24px',
              position: 'relative',
              paddingBottom: '8px'
            }}>
              {t.navHome} Map
              <span style={{
                position: 'absolute',
                left: 0,
                bottom: 0,
                width: '30px',
                height: '1px',
                backgroundColor: 'var(--color-gold)'
              }}></span>
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link to="/about" style={{ transition: '0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>{t.navAbout}</Link></li>
              <li><Link to="/consultation" style={{ transition: '0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>{t.bookingHeading}</Link></li>
              <li><Link to="/client-portal" style={{ transition: '0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>{t.navPortal}</Link></li>
              <li><Link to="/resources" style={{ transition: '0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>{t.navResources}</Link></li>
              <li><Link to="/blog" style={{ transition: '0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>{t.navBlog}</Link></li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 style={{
              color: 'var(--color-text-main)',
              fontFamily: 'var(--font-heading)',
              fontSize: '18px',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '24px',
              position: 'relative',
              paddingBottom: '8px'
            }}>
              {t.officeLocation}
              <span style={{
                position: 'absolute',
                left: 0,
                bottom: 0,
                width: '30px',
                height: '1px',
                backgroundColor: 'var(--color-gold)'
              }}></span>
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={18} style={{ color: 'var(--color-gold)', flexShrink: 0, marginTop: '2px' }} />
                <span>{t.officeAddress}</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={18} style={{ color: 'var(--color-gold)', flexShrink: 0 }} />
                <a href="tel:+919999988888" style={{ color: 'var(--color-text-main)' }}>+91 99999 88888</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={18} style={{ color: 'var(--color-gold)', flexShrink: 0 }} />
                <a href="mailto:info@akhandlegal.com" style={{ color: 'var(--color-text-main)' }}>info@akhandlegal.com</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Calendar size={18} style={{ color: 'var(--color-gold)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ color: 'var(--color-text-main)', fontSize: '13px' }}>{t.consultHoursTitle}</div>
                  <div style={{ fontSize: '12px', marginTop: '2px' }}>{t.consultHoursDates}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer Area */}
        <div style={{
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
          padding: '30px 0',
          marginChange: '40px 0',
          textAlign: 'justify',
          fontSize: '11px',
          lineHeight: '1.8'
        }}>
          <div style={{
            color: 'var(--color-gold)',
            fontFamily: 'var(--font-body)',
            fontWeight: 650,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginBottom: '8px'
          }}>
            {t.disclaimerTitle}
          </div>
          <p>{t.disclaimerDesc}</p>
        </div>

        {/* Footer Bottom copyright block */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '30px',
          fontSize: '12px'
        }}>
          <div>
            &copy; {new Date().getFullYear()} Akhand Pandey & Associates. {t.allRightsReserved}.
          </div>
          <div style={{ display: 'flex', gap: '20px', marginTop: '10px' }}>
            <Link to="/contact" style={{ borderBottom: '1px solid transparent' }} onMouseEnter={(e) => e.target.style.borderColor = 'currentColor'} onMouseLeave={(e) => e.target.style.borderColor = 'transparent'}>Terms of Representation</Link>
            <Link to="/contact" style={{ borderBottom: '1px solid transparent' }} onMouseEnter={(e) => e.target.style.borderColor = 'currentColor'} onMouseLeave={(e) => e.target.style.borderColor = 'transparent'}>Privacy Mandates</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
