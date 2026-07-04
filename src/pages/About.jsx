import React from 'react';
import { Award, BookOpen, Scale, ShieldAlert } from 'lucide-react';
import { translations } from '../data/translations';

export default function About({ lang }) {
  const t = translations[lang];

  return (
    <div style={{ padding: '80px 0', animation: 'fadeIn 0.5s ease' }}>
      <div className="container">
        
        {/* Page Header */}
        <div className="text-center" style={{ marginBottom: '60px' }}>
          <h1 style={{ fontSize: '42px', color: 'var(--color-text-main)', marginBottom: '16px' }}>{t.aboutTitle}</h1>
          <div style={{ width: '80px', height: '2px', backgroundColor: 'var(--color-gold)', margin: '0 auto' }}></div>
        </div>

        {/* Lead profile details */}
        <div className="about-grid-layout" style={{ marginBottom: '80px' }}>
          {/* Portrait Column */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{
              width: '100%',
              maxWidth: '320px',
              borderRadius: '4px',
              border: '1px solid var(--color-border)',
              padding: '12px',
              backgroundColor: 'var(--bg-secondary)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }}>
              <img 
                src="/advocate_picture.png" 
                alt="Advocate Akhand Pandey" 
                style={{
                  width: '100%',
                  height: '350px',
                  objectFit: 'cover',
                  borderRadius: '2px'
                }} 
              />
            </div>
          </div>

          {/* Biography texts */}
          <div>
            <h2 style={{
              fontSize: '26px',
              color: 'var(--color-gold)',
              marginBottom: '20px',
              fontFamily: 'var(--font-heading)'
            }}>
              {t.aboutBioTitle}
            </h2>
            <p style={{
              color: 'var(--color-text-main)',
              fontSize: '15px',
              lineHeight: '1.8',
              marginBottom: '20px'
            }}>
              {t.aboutBioLeft}
            </p>
            <p style={{
              color: 'var(--color-text-muted)',
              fontSize: '14px',
              lineHeight: '1.8',
              marginBottom: '30px'
            }}>
              {t.aboutBioRight}
            </p>

            {/* Credentials Info block */}
            <div style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--color-border)',
              padding: '30px',
              borderRadius: '3px'
            }}>
              <h3 style={{
                color: 'var(--color-text-main)',
                fontSize: '18px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <Award style={{ color: 'var(--color-gold)' }} />
                {t.aboutCredentials}
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                fontSize: '13px',
                color: 'var(--color-text-muted)'
              }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--color-gold)', borderRadius: '50%' }}></span>
                  {t.cred1}
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--color-gold)', borderRadius: '50%' }}></span>
                  {t.cred2}
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--color-gold)', borderRadius: '50%' }}></span>
                  {t.cred3}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Success Philosophy block */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--color-border)',
          borderRadius: '4px',
          padding: '50px 60px',
          textAlign: 'center',
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative',
          overflow: 'hidden'
        }} className="philosophy-block">
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            opacity: 0.03,
            color: 'var(--color-gold)'
          }}>
            <Scale size={180} />
          </div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '30px',
            color: 'var(--color-gold)',
            marginBottom: '20px'
          }}>
            {t.philosophyTitle}
          </h2>
          <p style={{
            color: 'var(--color-text-main)',
            fontSize: '15px',
            lineHeight: '1.8',
            maxWidth: '700px',
            margin: '0 auto',
            fontStyle: 'italic'
          }}>
            "{t.philosophyDesc}"
          </p>
        </div>

      </div>
    </div>
  );
}
