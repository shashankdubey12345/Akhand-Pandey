import React, { useState } from 'react';
import { FileText, Download, Eye, ChevronDown, Check } from 'lucide-react';
import { translations } from '../data/translations';

export default function Resources({ lang }) {
  const t = translations[lang];
  const [activeTemplate, setActiveTemplate] = useState(null);
  const [downloadMap, setDownloadMap] = useState({});

  const templates = [
    {
      id: 1,
      title: t.template1Title,
      type: "Self-Declaration Format (General Affidavit)",
      description: "Standard model used before Magistrates or Notaries for declaration of name, address change, or general declarations under solemn oath.",
      lines: [
        "BEFORE THE OATH COMMISSIONER / NOTARY PUBLIC",
        "AFFIDAVIT",
        "I, ______, S/o D/o Key ______, aged about __ years, residing at ______ do hereby solemnly affirm and state on oath as under:",
        "1. That I am the deponent herein and fully conversant with the facts of this affidavit.",
        "2. That my name as per official records is ______ and my date of birth matches ______.",
        "3. That the declarations stated herein above are true and correct to the best of my knowledge.",
        "DEPONENT",
        "VERIFICATION",
        "Verified at UP on this __ day of July 2026, that contents of my above affidavit are true and correct. No part is false."
      ]
    },
    {
      id: 2,
      title: t.template2Title,
      type: "Landlord Eviction Demand & Rent Arrears notice",
      description: "Formal legal warning drafted by an advocate to serve upon tenants defaulting on rent covenants under the Model Tenancy Act principles.",
      lines: [
        "FORMAL LEGAL NOTICE (REGISTERED AD)",
        "To, ______, Resident Tenant at Leasehold Premises ______.",
        "Under instructions from my client Advocate Akhand Pandey, you are hereby notified as follows:",
        "1. That you entered into a lease agreement dated ______ for a monthly rent of Rs. ______.",
        "2. That you defaulted in lease rental payments since ______ accumulating Rs. ______ in arrears.",
        "3. You are hereby called to clear said dues and vacate premises within 15 days of this notice, failing which legal civil lawsuits will commence.",
        "ADVOCATE AKHAND PANDEY & ASSOCIATES"
      ]
    },
    {
      id: 3,
      title: t.template3Title,
      type: "Cyber online Financial Complaint Guide Checklist",
      description: "Crucial guideline outlining bank notifications, account freeze protocols, and data file compiles needed for filing on National Cyber crime portal.",
      lines: [
        "COMPREHENSIVE CYBER COMPLAINT CHECKLIST",
        "Step 1: Save transaction notifications showing debit details and dates.",
        "Step 2: Dial immediate National Cyber Helpline 1930 to freeze fraud lock transactions.",
        "Step 3: Call home branch banking to lock internet access cards.",
        "Step 4: Register case within 24 hours on governmental portal: https://cybercrime.gov.in",
        "Step 5: File complaint copy with District Cyber cells for recovery actions."
      ]
    }
  ];

  const handleDownload = (id) => {
    setDownloadMap(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setDownloadMap(prev => ({ ...prev, [id]: false }));
      
      // Simulate file download by creating a fake text file download if they want
      const content = templates.find(t => t.id === id).lines.join('\n');
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `APA_Template_${id}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1000);
  };

  return (
    <div style={{ padding: '80px 0', animation: 'fadeIn 0.5s ease' }}>
      <div className="container">
        
        {/* Page Header */}
        <div className="text-center" style={{ marginBottom: '50px' }}>
          <h1 style={{ fontSize: '42px', color: '#fff', marginBottom: '16px' }}>{t.navResources}</h1>
          <div style={{ width: '80px', height: '2px', backgroundColor: 'var(--color-gold)', margin: '0 auto', marginBottom: '20px' }}></div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', maxWidth: '600px', margin: '0 auto' }}>
            {t.resourceSub}
          </p>
        </div>

        {/* Templates list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {templates.map((tpl) => {
            const isOpen = activeTemplate === tpl.id;
            const downloading = downloadMap[tpl.id];
            
            return (
              <div key={tpl.id} style={{
                backgroundColor: 'var(--bg-card)',
                border: `1px solid ${isOpen ? 'var(--color-gold)' : 'var(--color-border)'}`,
                borderRadius: '4px',
                padding: '30px',
                transition: 'var(--transition-fast)'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '20px'
                }}>
                  <div style={{ flex: 1, minWidth: '250px' }}>
                    <div style={{ fontSize: '11px', color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      {tpl.type}
                    </div>
                    <h3 style={{ fontSize: '20px', color: '#fff', marginTop: '6px', marginBottom: '12px', fontFamily: 'var(--font-heading)' }}>
                      {tpl.title}
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: '1.6', margin: 0 }}>
                      {tpl.description}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      onClick={() => setActiveTemplate(isOpen ? null : tpl.id)}
                      style={{
                        padding: '10px 18px',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--color-border)',
                        color: '#fff',
                        borderRadius: '3px',
                        fontSize: '12px',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <Eye size={14} />
                      {isOpen ? "Collapse Preview" : "View Template"}
                    </button>

                    <button
                      onClick={() => handleDownload(tpl.id)}
                      style={{
                        padding: '10px 18px',
                        backgroundColor: 'var(--color-gold)',
                        border: '1px solid var(--color-gold)',
                        color: '#000',
                        borderRadius: '3px',
                        fontSize: '12px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'var(--transition-fast)'
                      }}
                      disabled={downloading}
                    >
                      {downloading ? <Check size={14} /> : <Download size={14} />}
                      {downloading ? "Downloading..." : t.downloadBtn}
                    </button>
                  </div>
                </div>

                {/* Preview expandable block */}
                {isOpen && (
                  <div style={{
                    marginTop: '24px',
                    padding: '24px',
                    backgroundColor: 'var(--bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '3px',
                    fontFamily: 'Courier, monospace',
                    fontSize: '12px',
                    color: 'var(--color-text-main)',
                    lineHeight: '1.8',
                    whiteSpace: 'pre-line',
                    overflowX: 'auto',
                    animation: 'fadeIn 0.3s ease'
                  }}>
                    {tpl.lines.map((line, idx) => (
                      <div key={idx} style={{ marginBottom: line === '' ? '12px' : '6px' }}>{line}</div>
                    ))}
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
