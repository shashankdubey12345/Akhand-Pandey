import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, FileText, Clock, Upload, CheckCircle2, AlertTriangle, ArrowRight, ArrowLeft } from 'lucide-react';
import { translations } from '../data/translations';

export default function Consultation({ lang }) {
  const t = translations[lang];
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [caseCategory, setCaseCategory] = useState('');
  const [description, setDescription] = useState('');
  const [isEmergency, setIsEmergency] = useState(false);
  const [files, setFiles] = useState([]);
  const [timeSlot, setTimeSlot] = useState('');

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      const selected = Array.from(e.target.files).map(f => f.name);
      setFiles(prev => [...prev, ...selected]);
    }
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const triggerMockSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const stepsHeader = [
    { num: 1, label: t.stepInfo },
    { num: 2, label: t.stepCase },
    { num: 3, label: t.stepDocs },
    { num: 4, label: t.stepTime }
  ];

  return (
    <div style={{ padding: '80px 0', animation: 'fadeIn 0.5s ease' }}>
      <div className="container" style={{ maxWidth: '700px' }}>
        
        {/* Page Header */}
        {!submitted && (
          <div className="text-center" style={{ marginBottom: '50px' }}>
            <h1 style={{ fontSize: '38px', color: '#fff', marginBottom: '16px' }}>{t.bookingHeading}</h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>
              {t.bookingSub}
            </p>
          </div>
        )}

        {/* Success Screen Dialog */}
        {submitted ? (
          <div className="premium-card text-center" style={{ padding: '50px 40px' }}>
            <div style={{
              color: 'var(--color-gold)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-gold-glow)',
              border: '2px solid var(--color-gold)',
              marginBottom: '30px'
            }}>
              <CheckCircle2 size={40} />
            </div>

            <h2 style={{ fontSize: '28px', color: '#fff', marginBottom: '16px' }}>
              {t.bookingConfirm1}!
            </h2>
            
            <p style={{
              fontSize: '14px',
              color: 'var(--color-text-muted)',
              lineHeight: '1.8',
              maxWidth: '500px',
              margin: '0 auto 30px auto'
            }}>
              {t.bookingConfirm2}
            </p>

            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--color-border)',
              padding: '20px',
              borderRadius: '3px',
              display: 'inline-flex',
              flexDirection: 'column',
              gap: '8px',
              marginBottom: '40px',
              textAlign: 'left'
            }}>
              <div><strong style={{ color: '#fff' }}>Reference ID:</strong> <span style={{ color: 'var(--color-gold)' }}>APA-782</span></div>
              <div><strong style={{ color: '#fff' }}>Access Password:</strong> <span style={{ color: 'var(--color-gold)' }}>guest123</span></div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-dark)', marginTop: '4px' }}>*Use these credentials in the Client Portal to track updates.</div>
            </div>

            <div>
              <Link to="/client-portal" className="btn-gold" style={{ marginRight: '16px' }}>
                Go To Client Portal
              </Link>
              <Link to="/" className="btn-outline">
                {t.backToHome}
              </Link>
            </div>
          </div>
        ) : (
          /* Multi-step form wrapper */
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--color-border)',
            borderRadius: '4px',
            padding: '40px'
          }}>
            
            {/* Steps indicator bar */}
            <div className="step-indicator">
              {stepsHeader.map((s) => (
                <div
                  key={s.num}
                  className={`step-bubble ${step === s.num ? 'active' : ''} ${step > s.num ? 'completed' : ''}`}
                >
                  {step > s.num ? '✓' : s.num}
                </div>
              ))}
            </div>

            <form onSubmit={triggerMockSubmit}>
              
              {/* STEP 1: Client Info */}
              {step === 1 && (
                <div style={{ animation: 'fadeIn 0.25s ease' }}>
                  <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <User size={18} style={{ color: 'var(--color-gold)' }} />
                    {t.stepInfo}
                  </h3>
                  
                  <div className="form-group">
                    <label className="form-label">{t.formsName}</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      required 
                      value={name}
                      onChange={(e) => setName(e.target.value)} 
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t.formsEmail}</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t.formsPhone}</label>
                    <input 
                      type="tel" 
                      className="form-control" 
                      required 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '30px' }}>
                    <button type="button" onClick={nextStep} className="btn-gold" style={{ padding: '10px 24px' }}>
                      Next <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Case facts */}
              {step === 2 && (
                <div style={{ animation: 'fadeIn 0.25s ease' }}>
                  <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FileText size={18} style={{ color: 'var(--color-gold)' }} />
                    {t.stepCase}
                  </h3>

                  <div className="form-group">
                    <label className="form-label">{t.caseTypeSelect}</label>
                    <select
                      className="form-control"
                      value={caseCategory}
                      onChange={(e) => setCaseCategory(e.target.value)}
                      required
                    >
                      <option value="">-- Choose Practice Group --</option>
                      <option value="criminal">Criminal Defense & FIR</option>
                      <option value="bail">Bail or Anticipatory Appeal</option>
                      <option value="family">Divorce & Custody Disputes</option>
                      <option value="civil">Civil Suit & Recovery Property</option>
                      <option value="drafting">Legal Drafting & Deeds</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t.formsMsg}</label>
                    <textarea
                      rows="4"
                      className="form-control"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  {/* EMERGENCY ALERTS CHASSIS */}
                  <div style={{
                    border: `1.5px solid ${isEmergency ? '#8b0000' : 'var(--color-border)'}`,
                    backgroundColor: isEmergency ? 'rgba(139, 0, 0, 0.05)' : 'var(--bg-secondary)',
                    padding: '16px 20px',
                    borderRadius: '4px',
                    marginBottom: '20px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }} onClick={() => setIsEmergency(!isEmergency)}>
                    <input 
                      type="checkbox" 
                      checked={isEmergency} 
                      onChange={() => {}} // handled by click wrapper
                      style={{ marginTop: '5px', accentColor: '#ff3333' }}
                    />
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: isEmergency ? '#ff3333' : '#fff' }}>
                        {t.emergencyFlag}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                        Alerts attorney for urgent arrests, immediate bail petitions, or cyber financial locker freezes.
                      </div>
                    </div>
                  </div>

                  {isEmergency && (
                    <div style={{
                      backgroundColor: 'rgba(255, 193, 7, 0.05)',
                      border: '1.5px solid rgba(255, 193, 7, 0.3)',
                      color: 'rgba(255, 193, 7, 0.9)',
                      padding: '10px 14px',
                      borderRadius: '3px',
                      fontSize: '11px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '20px'
                    }}>
                      <AlertTriangle size={14} />
                      Emergency cases bypass general triage queue for immediate assessment.
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
                    <button type="button" onClick={prevStep} className="btn-outline" style={{ padding: '10px 24px' }}>
                      <ArrowLeft size={14} /> Back
                    </button>
                    <button type="button" onClick={nextStep} className="btn-gold" style={{ padding: '10px 24px' }}>
                      Next <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Secure upload */}
              {step === 3 && (
                <div style={{ animation: 'fadeIn 0.25s ease' }}>
                  <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Upload size={18} style={{ color: 'var(--color-gold)' }} />
                    {t.stepDocs}
                  </h3>

                  <div style={{
                    border: '2px dashed var(--color-border)',
                    borderRadius: '4px',
                    padding: '40px 20px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    backgroundColor: 'var(--bg-secondary)',
                    transition: 'var(--transition-fast)'
                  }} 
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (e.dataTransfer.files.length > 0) {
                      const names = Array.from(e.dataTransfer.files).map(f => f.name);
                      setFiles(prev => [...prev, ...names]);
                    }
                  }}
                  onClick={() => document.getElementById('secure-uploader').click()}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-gold)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--color-border)'}
                >
                    <Upload size={32} style={{ color: 'var(--color-gold)', marginBottom: '16px' }} />
                    <p style={{ fontSize: '13px', color: 'var(--color-text-main)', marginBottom: '8px' }}>
                      {t.docLabel}
                    </p>
                    <input
                      id="secure-uploader"
                      type="file"
                      multiple
                      style={{ display: 'none' }}
                      onChange={handleFileChange}
                    />
                  </div>

                  {files.length > 0 && (
                    <div style={{ marginTop: '20px' }}>
                      <div style={{ fontSize: '12px', color: '#fff', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
                        Selected Files ({files.length}):
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {files.map((name, i) => (
                          <div key={i} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            backgroundColor: 'var(--bg-primary)',
                            padding: '8px 12px',
                            borderRadius: '3px',
                            border: '1px solid var(--color-border)',
                            fontSize: '12px'
                          }}>
                            <span style={{ color: 'var(--color-text-main)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '85%' }}>
                              {name}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFile(i)}
                              style={{ background: 'none', border: 'none', color: '#ff3333', cursor: 'pointer', fontSize: '11px' }}
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
                    <button type="button" onClick={prevStep} className="btn-outline" style={{ padding: '10px 24px' }}>
                      <ArrowLeft size={14} /> Back
                    </button>
                    <button type="button" onClick={nextStep} className="btn-gold" style={{ padding: '10px 24px' }}>
                      Next <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: Scheduler slots */}
              {step === 4 && (
                <div style={{ animation: 'fadeIn 0.25s ease' }}>
                  <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={18} style={{ color: 'var(--color-gold)' }} />
                    {t.stepTime}
                  </h3>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                    gap: '12px',
                    marginBottom: '20px'
                  }}>
                    {["10:00 AM - 11:30 AM", "12:00 PM - 01:30 PM", "02:30 PM - 04:00 PM", "04:30 PM - 06:00 PM"].map((slot) => {
                      const isSelected = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          style={{
                            padding: '16px 12px',
                            backgroundColor: isSelected ? 'var(--color-gold-glow)' : 'var(--bg-secondary)',
                            color: isSelected ? 'var(--color-gold)' : 'var(--color-text-muted)',
                            border: `1px solid ${isSelected ? 'var(--color-gold)' : 'var(--color-border)'}`,
                            borderRadius: '3px',
                            fontSize: '11px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            transition: 'var(--transition-fast)'
                          }}
                          onMouseEnter={(e) => { if(!isSelected) e.currentTarget.style.borderColor = 'var(--color-gold)'; }}
                          onMouseLeave={(e) => { if(!isSelected) e.currentTarget.style.borderColor = 'var(--color-border)'; }}
                        >
                          <Calendar size={13} style={{ marginBottom: '8px', display: 'block', margin: '0 auto 8px auto' }} />
                          {slot}
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
                    <button type="button" onClick={prevStep} className="btn-outline" style={{ padding: '10px 24px' }}>
                      <ArrowLeft size={14} /> Back
                    </button>
                    <button type="submit" className="btn-gold" style={{ padding: '10px 24px' }} disabled={!timeSlot}>
                      {t.submitBtn}
                    </button>
                  </div>
                </div>
              )}

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
