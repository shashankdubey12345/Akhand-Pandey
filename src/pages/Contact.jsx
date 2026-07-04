import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { translations } from '../data/translations';

export default function Contact({ lang }) {
  const t = translations[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 100);
  };

  return (
    <div style={{ padding: '80px 0', animation: 'fadeIn 0.5s ease' }}>
      <div className="container">
        
        {/* Page Header */}
        <div className="text-center" style={{ marginBottom: '60px' }}>
          <h1 style={{ fontSize: '42px', color: 'var(--color-text-main)', marginBottom: '16px' }}>{t.contactTitle}</h1>
          <div style={{ width: '80px', height: '2px', backgroundColor: 'var(--color-gold)', margin: '0 auto', marginBottom: '20px' }}></div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', maxWidth: '600px', margin: '0 auto' }}>
            {t.contactSubtitle}
          </p>
        </div>

        {/* Responsive Grid layout from index.css */}
        <div className="contact-grid-layout">
          
          {/* Left Column: Coordinates Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            
            {/* Info Cards */}
            <div style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--color-border)',
              padding: '30px',
              borderRadius: '4px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px'
            }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{
                  color: 'var(--color-gold)',
                  backgroundColor: 'var(--color-gold-glow)',
                  border: '1px solid var(--color-border)',
                  width: '42px',
                  height: '42px',
                  borderRadius: '3px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--color-text-main)', fontSize: '15px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                    {t.officeLocation}
                  </h4>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', lineHeight: '1.6' }}>
                    {t.officeAddress}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{
                  color: 'var(--color-gold)',
                  backgroundColor: 'var(--color-gold-glow)',
                  border: '1px solid var(--color-border)',
                  width: '42px',
                  height: '42px',
                  borderRadius: '3px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Phone size={20} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--color-text-main)', fontSize: '15px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                    Telephone Contacts
                  </h4>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', margin: 0 }}>
                    Official: <a href="tel:+919999988888" style={{ color: 'var(--color-text-main)', fontWeight: 550 }}>+91 99999 88888</a>
                  </p>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '4px', margin: 0 }}>
                    Emergency Callback: <a href="tel:+919999988888" style={{ color: 'var(--color-text-main)', fontWeight: 550 }}>+91 99999 88888</a>
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{
                  color: 'var(--color-gold)',
                  backgroundColor: 'var(--color-gold-glow)',
                  border: '1px solid var(--color-border)',
                  width: '42px',
                  height: '42px',
                  borderRadius: '3px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Mail size={20} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--color-text-main)', fontSize: '15px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                    Electronic Correspondence
                  </h4>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', margin: 0 }}>
                    General: <a href="mailto:info@akhandlegal.com" style={{ color: 'var(--color-text-main)', fontWeight: 550 }}>info@akhandlegal.com</a>
                  </p>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '4px', margin: 0 }}>
                    Portal Admin: <a href="mailto:portal@akhandlegal.com" style={{ color: 'var(--color-text-main)', fontWeight: 550 }}>portal@akhandlegal.com</a>
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{
                  color: 'var(--color-gold)',
                  backgroundColor: 'var(--color-gold-glow)',
                  border: '1px solid var(--color-border)',
                  width: '42px',
                  height: '42px',
                  borderRadius: '3px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Clock size={20} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--color-text-main)', fontSize: '15px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                    {t.consultHoursTitle}
                  </h4>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', lineHeight: '1.6' }}>
                    {t.consultHoursDates}
                  </p>
                </div>
              </div>
            </div>

            {/* Premium styled map frame */}
            <div style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--color-border)',
              borderRadius: '4px',
              padding: '16px',
              height: '240px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Mock dark luxury grid drawing */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: 'radial-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(to right, var(--bg-secondary) 1px, transparent 1px), linear-gradient(to bottom, var(--bg-secondary) 1px, transparent 1px)',
                backgroundSize: '16px 16px',
                opacity: 0.5
              }}></div>
              
              <div className="text-center" style={{ zIndex: 1, padding: '20px' }}>
                <MapPin size={36} style={{ color: 'var(--color-gold)', margin: '0 auto 12px auto', display: 'block', filter: 'drop-shadow(0 0 10px var(--color-gold-glow))' }} />
                <h4 style={{ color: 'var(--color-text-main)', fontSize: '14px', marginBottom: '6px' }}>APA Consortium - Sessions Court Chambers</h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '11px', lineHeight: '1.4' }}>Uttar Pradesh, India</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    color: 'var(--color-gold)',
                    fontSize: '11px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    marginTop: '12px'
                  }}
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interaction Form */}
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--color-border)',
            padding: '40px',
            borderRadius: '4px'
          }}>
            {sent ? (
              <div className="text-center" style={{ padding: '40px 0' }}>
                <CheckCircle size={50} style={{ color: 'var(--color-gold)', marginBottom: '20px', display: 'block', margin: '0 auto 20px auto' }} />
                <h3 style={{ fontSize: '24px', color: 'var(--color-text-main)', marginBottom: '12px' }}>Message Dispatched</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', lineHeight: '1.6' }}>
                  {t.sendConfirm}
                </p>
                <button onClick={() => setSent(false)} className="btn-outline" style={{ marginTop: '24px', padding: '8px 24px', fontSize: '12px' }}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '20px', color: 'var(--color-text-main)', marginBottom: '24px', fontFamily: 'var(--font-heading)' }}>
                  Submit Case Assessment Query
                </h3>

                <div className="form-group">
                  <label className="form-label">{t.formsName}</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t.formsEmail}</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t.formsPhone}</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t.formsMsg}</label>
                  <textarea
                    rows="5"
                    className="form-control"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                  <Send size={14} /> Send Secure Message
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
