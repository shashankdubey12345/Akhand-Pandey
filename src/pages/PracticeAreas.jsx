import React, { useState } from 'react';
import { Shield, Scale, Heart, FileText, Landmark, MessageCircle } from 'lucide-react';
import { translations } from '../data/translations';

export default function PracticeAreas({ lang }) {
  const t = translations[lang];
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filterTabs = [
    { id: 'all', label: t.paFilterAll },
    { id: 'criminal', label: t.paFilterCrim },
    { id: 'family', label: t.paFilterFamily },
    { id: 'civil', label: t.paFilterCivil },
    { id: 'doc', label: t.paFilterDoc }
  ];

  const practiceItems = [
    {
      category: 'criminal',
      icon: <Shield size={24} />,
      title: t.criminalTitle,
      subItems: ["Criminal Defense Trials", "Oxlint complaints", "NDPS Cases & Narcotics", "Cyber Crime & Online Fraud", "FIR Quashing petitions"]
    },
    {
      category: 'criminal',
      icon: <Scale size={24} />,
      title: t.bailTitle,
      subItems: ["Anticipatory Bail (Sec 438 CrPC / 482 BNSS)", "Regular Sessions Bail (Sec 439)", "High Court Bail Appeals", "Transit Bails & Stay Actions"]
    },
    {
      category: 'family',
      icon: <Heart size={24} />,
      title: t.familyTitle,
      subItems: ["Mutual Consent Divorce (HMA 13B)", "Domestic Violence filings", "Child Custody disputes", "Maintenance & Alimony petitions"]
    },
    {
      category: 'civil',
      icon: <Landmark size={24} />,
      title: t.civilTitle,
      subItems: ["Property Title litigation", "Monetary recovery suits", "Injunctions & Stay actions", "High Court Writ Petitions"]
    },
    {
      category: 'doc',
      icon: <FileText size={24} />,
      title: "Legal Drafting & Conveyancing",
      subItems: ["Commercial Contracts & Deeds", "Registered Wills & Trust acts", "Legal Notice Drafting", "Affidavits & Declarations"]
    },
    {
      category: 'doc',
      icon: <FileText size={24} />,
      title: "Constitutional Remedies",
      subItems: ["Article 226 Writs before High Courts", "Special Leave Petitions (SLPs)", "District Court Appeals", "Review & Revision petitions"]
    }
  ];

  const filteredItems = selectedFilter === 'all' 
    ? practiceItems 
    : practiceItems.filter(item => item.category === selectedFilter);

  return (
    <div style={{ padding: '80px 0', animation: 'fadeIn 0.5s ease' }}>
      <div className="container">
        
        {/* Page Header */}
        <div className="text-center" style={{ marginBottom: '50px' }}>
          <h1 style={{ fontSize: '42px', color: '#fff', marginBottom: '16px' }}>{t.navPractice}</h1>
          <div style={{ width: '80px', height: '2px', backgroundColor: 'var(--color-gold)', margin: '0 auto', marginBottom: '20px' }}></div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', maxWidth: '600px', margin: '0 auto' }}>
            Choose a practice group below to explore legal services, drafts, representation guidelines, and consultation metrics.
          </p>
        </div>

        {/* Filter Tabs Row */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '50px'
        }}>
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              style={{
                backgroundColor: selectedFilter === tab.id ? 'var(--color-gold)' : 'var(--bg-secondary)',
                color: selectedFilter === tab.id ? '#000' : 'var(--color-text-muted)',
                border: `1px solid ${selectedFilter === tab.id ? 'var(--color-gold)' : 'var(--color-border)'}`,
                padding: '10px 24px',
                borderRadius: '3px',
                fontSize: '12px',
                fontWeight: 650,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => {
                if (selectedFilter !== tab.id) {
                  e.currentTarget.style.borderColor = 'var(--color-gold)';
                  e.currentTarget.style.color = '#fff';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedFilter !== tab.id) {
                  e.currentTarget.style.borderColor = 'var(--color-border)';
                  e.currentTarget.style.color = 'var(--color-text-muted)';
                }
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Practice Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '30px'
        }}>
          {filteredItems.map((item, idx) => (
            <div key={idx} className="premium-card" style={{
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{
                color: 'var(--color-gold)',
                marginBottom: '20px',
                padding: '8px',
                width: '42px',
                height: '42px',
                backgroundColor: 'var(--color-gold-glow)',
                borderRadius: '3px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--color-border)'
              }}>
                {item.icon}
              </div>
              
              <h3 style={{
                fontSize: '20px',
                color: '#fff',
                marginBottom: '20px',
                fontFamily: 'var(--font-heading)'
              }}>{item.title}</h3>

              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                fontSize: '13px',
                color: 'var(--color-text-muted)'
              }}>
                {item.subItems.map((sub, sIdx) => (
                  <li key={sIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '4px', height: '4px', backgroundColor: 'var(--color-gold)', borderRadius: '50%' }}></span>
                    <span>{sub}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
