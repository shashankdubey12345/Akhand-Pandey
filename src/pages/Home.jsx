import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, Scale, Clock, Briefcase, Award, Landmark, Key, Phone, 
  MessageSquare, ChevronRight, HelpCircle, ChevronDown, CheckCircle 
} from 'lucide-react';
import { translations } from '../data/translations';

export default function Home({ lang }) {
  const t = translations[lang];
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const practiceCards = [
    { icon: <Shield size={28} />, title: t.criminalTitle, desc: t.criminalDesc },
    { icon: <Scale size={28} />, title: t.bailTitle, desc: t.bailDesc },
    { icon: <Briefcase size={28} />, title: t.familyTitle, desc: t.familyDesc },
    { icon: <Landmark size={28} />, title: t.civilTitle, desc: t.civilDesc }
  ];

  const wcuFeatures = [
    { icon: <Award size={32} />, title: t.wcuExpTitle, desc: t.wcuExpDesc },
    { icon: <Clock size={32} />, title: t.wcuResponseTitle, desc: t.wcuResponseDesc },
    { icon: <Key size={32} />, title: t.wcuConfTitle, desc: t.wcuConfDesc },
    { icon: <CheckCircle size={32} />, title: t.wcuStrategyTitle, desc: t.wcuStrategyDesc }
  ];

  const timelineSteps = [
    { id: 1, title: t.hwhStep1Title, desc: t.hwhStep1Desc },
    { id: 2, title: t.hwhStep2Title, desc: t.hwhStep2Desc },
    { id: 3, title: t.hwhStep3Title, desc: t.hwhStep3Desc },
    { id: 4, title: t.hwhStep4Title, desc: t.hwhStep4Desc },
    { id: 5, title: t.hwhStep5Title, desc: t.hwhStep5Desc }
  ];

  const faqItems = [
    { q: t.faqQ1, a: t.faqA1 },
    { q: t.faqQ2, a: t.faqA2 },
    { q: t.faqQ3, a: t.faqA3 },
    { q: t.faqQ4, a: t.faqA4 }
  ];

  return (
    <div className="homepage-content" style={{ animation: 'fadeIn 0.5s ease' }}>
      
      {/* 1. Hero Section */}
      <section style={{
        backgroundImage: 'radial-gradient(circle at 10% 20%, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid var(--color-border)',
        paddingTop: '60px',
        paddingBottom: '80px'
      }}>
        {/* Responsive Grid layout from index.css */}
        <div className="container hero-grid-layout">
          
          {/* Left Text Column */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              border: '1px solid var(--color-gold)',
              padding: '6px 16px',
              borderRadius: '20px',
              fontSize: '11px',
              color: 'var(--color-gold)',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              marginBottom: '24px',
              backgroundColor: 'var(--color-gold-glow)'
            }}>
              <Scale size={12} />
              APA Consortium | High Court Chambers
            </div>
            
            <h1 style={{
              fontSize: '46px',
              color: 'var(--color-text-main)',
              marginBottom: '20px',
              lineHeight: '1.2',
              fontFamily: 'var(--font-heading)'
            }}>
              <span className="gold-gradient-text">{t.heroHeadline}</span>
            </h1>

            <p style={{
              fontSize: '15px',
              color: 'var(--color-text-muted)',
              marginBottom: '32px',
              lineHeight: '1.8'
            }}>
              {t.heroSubheadline}
            </p>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px'
            }}>
              <Link to="/consultation" className="btn-gold">
                {t.heroPrimaryCTA}
              </Link>
              <a href="https://wa.me/919999988888" target="_blank" rel="noopener noreferrer" className="btn-outline">
                <MessageSquare size={16} />
                {t.whatsappBtn}
              </a>
              <a href="tel:+919999988888" className="btn-emergency">
                <Phone size={13} style={{ transform: 'rotate(90deg)' }} />
                {t.heroEmergencyCTA}
              </a>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '380px',
              borderRadius: '4px',
              border: '1px solid var(--color-border)',
              overflow: 'hidden',
              boxShadow: '0 30px 60px rgba(0,0,0,0.5), 0 0 30px var(--color-gold-glow)',
              backgroundColor: 'var(--bg-secondary)'
            }}>
              <img 
                src="/advocate_picture.png" 
                alt="Advocate Akhand Pandey" 
                style={{
                  width: '100%',
                  height: '380px',
                  objectFit: 'cover',
                  display: 'block'
                }} 
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top, rgba(10,10,10,0.95), transparent)',
                padding: '20px 24px',
                textAlign: 'center',
                borderTop: '1px solid var(--color-border)'
              }}>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '20px',
                  color: '#fff',
                  margin: 0
                }}>Advocate Akhand Pandey</h3>
                <p style={{
                  fontSize: '11px',
                  color: 'var(--color-gold)',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  marginTop: '4px',
                  margin: 0
                }}>Delhi & Allahabad High Chambers</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Trust Metrics Section */}
      <section style={{
        backgroundColor: 'var(--bg-tertiary)',
        borderBottom: '1px solid var(--color-border)',
        padding: '50px 0'
      }}>
        <div className="container">
          <div className="metrics-grid-layout">
            <div style={{ padding: '10px' }}>
              <div style={{ fontSize: '40px', fontWeight: '700', color: 'var(--color-gold)', fontFamily: 'var(--font-heading)' }}>12+</div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '6px' }}>{t.metricYears}</div>
            </div>
            <div style={{ padding: '10px' }}>
              <div style={{ fontSize: '40px', fontWeight: '700', color: 'var(--color-gold)', fontFamily: 'var(--font-heading)' }}>500+</div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '6px' }}>{t.metricConsults}</div>
            </div>
            <div style={{ padding: '10px' }}>
              <div style={{ fontSize: '40px', fontWeight: '700', color: 'var(--color-gold)', fontFamily: 'var(--font-heading)' }}>300+</div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '6px' }}>{t.metricCases}</div>
            </div>
            <div style={{ padding: '10px' }}>
              <div style={{ fontSize: '40px', fontWeight: '700', color: 'var(--color-gold)', fontFamily: 'var(--font-heading)' }}>100%</div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '6px' }}>{t.metricConfidentiality}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Practice Areas Grid */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <h2 style={{ fontSize: '38px', color: 'var(--color-text-main)', marginBottom: '16px' }}>{t.practiceTitle}</h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '14px' }}>
              {t.practiceSubtitle}
            </p>
          </div>

          <div className="practice-grid-layout" style={{ marginBottom: '40px' }}>
            {practiceCards.map((card, i) => (
              <div key={i} className="premium-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{
                  color: 'var(--color-gold)',
                  marginBottom: '24px',
                  backgroundColor: 'var(--color-gold-glow)',
                  width: '56px',
                  height: '56px',
                  borderRadius: '3px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--color-border)'
                }}>
                  {card.icon}
                </div>
                <h3 style={{ fontSize: '20px', color: 'var(--color-text-main)', marginBottom: '12px' }}>{card.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: '1.6', flex: 1, marginBottom: '20px' }}>{card.desc}</p>
                <Link to="/practice-areas" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  color: 'var(--color-gold)',
                  fontWeight: 650,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  marginTop: 'auto'
                }}>
                  Explore Chamber <ChevronRight size={14} />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/practice-areas" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              borderBottom: '1px solid var(--color-gold)',
              paddingBottom: '4px',
              color: 'var(--color-gold)',
              fontSize: '14px',
              fontWeight: 500,
              letterSpacing: '1px'
            }}>
              {t.viewAllPractice} <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="section-padding" style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)'
      }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '65px' }}>
            <h2 style={{ fontSize: '38px', color: 'var(--color-text-main)', marginBottom: '16px' }}>{t.wcuTitle}</h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '14px' }}>
              {t.wcuSubtitle}
            </p>
          </div>

          <div className="wcu-grid-layout">
            {wcuFeatures.map((item, idx) => (
              <div key={idx} style={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--color-border)',
                padding: '30px',
                borderRadius: '3px'
              }}>
                <div style={{ color: 'var(--color-gold)', marginBottom: '16px' }}>
                  {item.icon}
                </div>
                <h4 style={{ fontSize: '18px', color: 'var(--color-text-main)', marginBottom: '10px' }}>{item.title}</h4>
                <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. "How We help" Timeline */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <h2 style={{ fontSize: '38px', color: 'var(--color-text-main)', marginBottom: '16px' }}>{t.hwhTitle}</h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '14px' }}>
              {t.hwhSubtitle}
            </p>
          </div>

          <div className="timeline">
            {timelineSteps.map((step) => (
              <div key={step.id} className="timeline-item">
                <div className="timeline-badge">{step.id}</div>
                <div className="timeline-content">
                  <h4 style={{ color: 'var(--color-text-main)', fontSize: '18px', marginBottom: '8px' }}>{step.title}</h4>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Emergency Legal Help Banner */}
      <section style={{
        background: 'linear-gradient(135deg, #4a0000 0%, #150000 100%)',
        borderTop: '2px solid #8b0000',
        borderBottom: '2px solid #8b0000',
        padding: '60px 0'
      }}>
        <div className="container" style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '32px',
            color: '#fff',
            marginBottom: '12px'
          }}>{t.emergencyHeadline}</h2>
          <p style={{
            fontSize: '15px',
            color: '#ffc1c1',
            maxWidth: '600px',
            lineHeight: '1.6',
            marginBottom: '24px'
          }}>{t.emergencyText}</p>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px',
            justifyContent: 'center'
          }}>
            <a href="tel:+919999988888" className="btn-emergency" style={{ padding: '16px 36px', fontSize: '14px' }}>
              <Phone size={15} style={{ transform: 'rotate(90deg)' }} />
              {t.callNow} (+91 99999 88888)
            </a>
            <a
              href="https://wa.me/919999988888"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: 'transparent',
                color: '#fff',
                border: '1.5px solid #ff3333',
                padding: '16px 36px',
                borderRadius: '3px',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 650,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = '#ff3333'}
            >
              <MessageSquare size={16} fill="currentColor" />
              {t.whatsappBtn}
            </a>
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <h2 style={{ fontSize: '38px', color: 'var(--color-text-main)', marginBottom: '16px' }}>{t.testiTitle}</h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '14px' }}>
              {t.testiSubtitle}
            </p>
          </div>

          <div className="wcu-grid-layout">
            <div className="premium-card" style={{ fontStyle: 'italic', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <p style={{ color: 'var(--color-text-main)', fontSize: '14px', lineHeight: '1.8' }}>{t.testi1Text}</p>
              <div style={{ marginTop: '20px', color: 'var(--color-gold)', fontSize: '13px', fontWeight: 600, fontStyle: 'normal' }}>
                {t.testi1Author}
              </div>
            </div>
            <div className="premium-card" style={{ fontStyle: 'italic', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <p style={{ color: 'var(--color-text-main)', fontSize: '14px', lineHeight: '1.8' }}>{t.testi2Text}</p>
              <div style={{ marginTop: '20px', color: 'var(--color-gold)', fontSize: '13px', fontWeight: 600, fontStyle: 'normal' }}>
                {t.testi2Author}
              </div>
            </div>
            <div className="premium-card" style={{ fontStyle: 'italic', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <p style={{ color: 'var(--color-text-main)', fontSize: '14px', lineHeight: '1.8' }}>{t.testi3Text}</p>
              <div style={{ marginTop: '20px', color: 'var(--color-gold)', fontSize: '13px', fontWeight: 600, fontStyle: 'normal' }}>
                {t.testi3Author}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section className="section-padding" style={{
        backgroundColor: 'var(--bg-primary)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)'
      }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="text-center" style={{ marginBottom: '50px' }}>
            <h2 style={{ fontSize: '38px', color: 'var(--color-text-main)', marginBottom: '16px' }}>{t.faqTitle}</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
              {t.faqSubtitle}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {faqItems.map((item, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    style={{
                      width: '100%',
                      padding: '24px',
                      background: 'none',
                      border: 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      textAlign: 'left',
                      cursor: 'pointer',
                      color: isOpen ? 'var(--color-gold)' : 'var(--color-text-main)',
                      fontFamily: 'var(--font-body)',
                      fontWeight: 600,
                      fontSize: '15px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <HelpCircle size={18} style={{ color: 'var(--color-gold)', flexShrink: 0 }} />
                      <span>{item.q}</span>
                    </div>
                    <ChevronDown size={18} style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      flexShrink: 0
                    }} />
                  </button>

                  <div style={{
                    maxHeight: isOpen ? '300px' : '0px',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      padding: '0 24px 24px 54px',
                      color: 'var(--color-text-muted)',
                      fontSize: '13px',
                      lineHeight: '1.7',
                      borderTop: '1px solid var(--color-border-subtle)'
                    }}>
                      {item.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
