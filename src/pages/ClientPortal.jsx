import React, { useState } from 'react';
import { Lock, FileText, Calendar, Upload, Plus, CheckCircle, Clock } from 'lucide-react';
import { translations } from '../data/translations';

const MOCK_PORTAL_DATABASE = {
  "APA-782": {
    clientName: "Shashank Dubey",
    caseNumber: "APA/2026/CRM-881",
    caseCategory: "Anticipatory Bail Matters",
    hearingDate: "July 24, 2026 at 10:30 AM",
    hearingLocation: "Courtroom No. 7, Allahabad High Court",
    stage: 2, // 1: Drafting, 2: Filed, 3: Hearings, 4: Resolved
    documents: [
      { name: "Draft_Bail_Petition_V2.pdf", size: "1.4 MB", date: "July 01, 2026" },
      { name: "Police_Report_Complaints.pdf", size: "840 KB", date: "June 28, 2026" }
    ]
  },
  "APA-950": {
    clientName: "Vikram Malhotra",
    caseNumber: "APA/2026/CIV-102",
    caseCategory: "Commercial Property Injunction",
    hearingDate: "August 12, 2026 at 11:15 AM",
    hearingLocation: "Chamber of District Judge, Saket Complex, Delhi",
    stage: 1, // 1: Drafting, 2: Filed, 3: Hearings, 4: Resolved
    documents: [
      { name: "Title_Deed_Verification.docx", size: "620 KB", date: "June 30, 2026" },
      { name: "Legal_Notice_Served.pdf", size: "2.1 MB", date: "June 15, 2026" }
    ]
  }
};

export default function ClientPortal({ lang }) {
  const t = translations[lang];
  const [clientId, setClientId] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeClient, setActiveClient] = useState(null);

  // Doc Vault State
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [newFileName, setNewFileName] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const cleanId = clientId.trim().toUpperCase();
    const data = MOCK_PORTAL_DATABASE[cleanId];
    
    if (data && password === 'guest123') {
      setActiveClient(data);
      setUploadedFiles(data.documents);
      setErrorMsg('');
    } else {
      setErrorMsg(t.portalError);
    }
  };

  const handleAddMockFile = (e) => {
    e.preventDefault();
    if (!newFileName.trim()) return;

    const newDoc = {
      name: newFileName.endsWith('.pdf') ? newFileName : `${newFileName}.pdf`,
      size: "450 KB",
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    };

    setUploadedFiles(prev => [newDoc, ...prev]);
    setNewFileName('');
  };

  return (
    <div style={{ padding: '80px 0', animation: 'fadeIn 0.5s ease' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        {/* Verification / Login state */}
        {!activeClient ? (
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--color-border)',
            borderRadius: '4px',
            padding: '40px',
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            <div className="text-center" style={{ marginBottom: '30px' }}>
              <div style={{
                color: 'var(--color-gold)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-gold-glow)',
                border: '1px solid var(--color-border)',
                marginBottom: '16px'
              }}>
                <Lock size={26} />
              </div>
              <h2 style={{ fontSize: '24px', color: '#fff' }}>{t.navPortal}</h2>
              <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '8px', lineHeight: '1.6' }}>
                {t.portalIntro}
              </p>
            </div>

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label">{t.portalUser}</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. APA-782"
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">{t.portalPass}</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Security Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {errorMsg && (
                <div style={{
                  backgroundColor: 'rgba(139, 0, 0, 0.1)',
                  border: '1px solid #8b0000',
                  color: '#ff6666',
                  padding: '12px',
                  borderRadius: '3px',
                  fontSize: '11px',
                  lineHeight: '1.6',
                  marginBottom: '20px'
                }}>
                  {errorMsg}
                </div>
              )}

              <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                {t.portalBtn}
              </button>
            </form>
          </div>
        ) : (
          /* Logged In Portal Dashboard */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            
            {/* Header info */}
            <div style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--color-border)',
              padding: '30px',
              borderRadius: '4px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '20px'
            }}>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '1px' }}>Welcome back,</span>
                <h2 style={{ fontSize: '24px', color: '#fff', margin: '4px 0' }}>{activeClient.clientName}</h2>
                <div style={{ fontSize: '12px', color: 'var(--color-text-dark)' }}>Authenticated Secure Access Channel</div>
              </div>
              <button 
                onClick={() => setActiveClient(null)} 
                className="btn-outline" 
                style={{ padding: '8px 16px', fontSize: '11px' }}
              >
                Secure Log Out
              </button>
            </div>

            {/* Case Snapshot & Info */}
            <div style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--color-border)',
              padding: '30px',
              borderRadius: '4px'
            }}>
              <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '20px', fontFamily: 'var(--font-heading)' }}>
                {t.caseSummary}
              </h3>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
                marginBottom: '40px'
              }}>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>File Reference No:</div>
                  <div style={{ color: 'var(--color-gold)', fontWeight: 600, fontSize: '14px', marginTop: '4px' }}>{activeClient.caseNumber}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Category/Matter:</div>
                  <div style={{ color: '#fff', fontWeight: 550, fontSize: '14px', marginTop: '4px' }}>{activeClient.caseCategory}</div>
                </div>
              </div>

              {/* Progress bar stages */}
              <div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '16px', textTransform: 'uppercase' }}>
                  Litigation Lifecycle Status:
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  position: 'relative',
                  marginBottom: '20px'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '5%',
                    right: '5%',
                    height: '2px',
                    backgroundColor: 'var(--color-border)',
                    zIndex: 0
                  }}>
                    <div style={{
                      height: '100%',
                      backgroundColor: 'var(--color-gold)',
                      width: `${(activeClient.stage - 1) * 33.3}%`,
                      transition: 'width 1s ease'
                    }}></div>
                  </div>

                  {["Drafting", "Filed", "Trial Hearings", "Verdict / Resolved"].map((label, idx) => {
                    const stepNum = idx + 1;
                    const isDone = activeClient.stage >= stepNum;
                    const isActive = activeClient.stage === stepNum;
                    return (
                      <div key={label} style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        zIndex: 1,
                        position: 'relative',
                        width: '25%'
                      }}>
                        <div style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          backgroundColor: isDone ? 'var(--color-gold)' : 'var(--bg-secondary)',
                          border: `2px solid ${isDone || isActive ? 'var(--color-gold)' : 'var(--color-border)'}`,
                          color: isDone ? '#000' : 'var(--color-text-dark)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '10px',
                          fontWeight: 'bold'
                        }}>
                          {isDone ? '✓' : stepNum}
                        </div>
                        <div style={{
                          fontSize: '11px',
                          color: isDone ? '#fff' : 'var(--color-text-dark)',
                          marginTop: '8px',
                          fontWeight: isActive ? '600' : '400',
                          textAlign: 'center'
                        }}>{label}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Hearing Grid calendar */}
            <div style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--color-border)',
              padding: '30px',
              borderRadius: '4px'
            }}>
              <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'var(--font-heading)' }}>
                <Calendar size={18} style={{ color: 'var(--color-gold)' }} />
                {t.nextHearing}
              </h3>
              
              <div style={{
                backgroundColor: 'var(--bg-primary)',
                borderLeft: '4px solid var(--color-gold)',
                padding: '20px',
                borderRadius: '3px'
              }}>
                <div style={{ color: '#fff', fontSize: '15px', fontWeight: 600 }}>{activeClient.hearingDate}</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '6px' }}>{activeClient.hearingLocation}</div>
              </div>
            </div>

            {/* Document Vault (Adding files) */}
            <div style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--color-border)',
              padding: '30px',
              borderRadius: '4px'
            }}>
              <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'var(--font-heading)' }}>
                <FileText size={18} style={{ color: 'var(--color-gold)' }} />
                {t.activeDocTitle}
              </h3>

              {/* Add file mock form */}
              <form onSubmit={handleAddMockFile} style={{
                display: 'flex',
                gap: '10px',
                marginBottom: '24px'
              }}>
                <input
                  type="text"
                  placeholder="Upload file name copy (e.g. Affidavit_Response)"
                  className="form-control"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button type="submit" className="btn-gold" style={{ padding: '8px 16px', fontSize: '12px' }}>
                  <Plus size={16} /> Upload Doc
                </button>
              </form>

              {/* List files */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {uploadedFiles.map((doc, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: 'var(--bg-primary)',
                    border: '1px solid var(--color-border)',
                    padding: '12px 16px',
                    borderRadius: '3px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                      <FileText size={20} style={{ color: 'var(--color-gold)', flexShrink: 0 }} />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ color: '#fff', fontSize: '13px', fontWeight: 550, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.name}</div>
                        <div style={{ fontSize: '11px', color: 'var(--color-text-dark)', marginTop: '2px' }}>{doc.date}</div>
                      </div>
                    </div>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-dark)', flexShrink: 0 }}>{doc.size}</span>
                  </div>
                ))}
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
