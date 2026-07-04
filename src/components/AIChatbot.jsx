import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SYSTEM_LEGAL_DATABANK = {
  en: {
    welcome: "Greetings, I am the AI Legal Assistant for Akhand Pandey & Associates. I can clarify basic questions on Indian courts, bail procedures, and drafts. What details can I compile for you today?",
    placeholder: "Ask about bail, divorce, FIR, property fraud...",
    ctaText: "Require professional court representation?",
    ctaBtn: "Book Chamber Consultation",
    typing: "Chamber AI is evaluating...",
    suggestions: [
      { trigger: "Bail Rights", text: "How do I secure bail or anticipatory bail?" },
      { trigger: "Cyber Fraud", text: "What to do immediately in cyber fraud cases?" },
      { trigger: "Divorce Steps", text: "What is the procedure for Mutual Divorce?" },
      { trigger: "FIR Actions", text: "How to resolve false FIR allegations?" },
    ],
    responses: {
      bail: "Under Section 438 of CrPC (referred to as Section 482 under BNSS), you can apply for Anticipatory Bail before the Court of Sessions or High Court if there is apprehension of arrest in a non-bailable offense. Regular Bail is filed under Section 439 post-arrest. Our chambers specialize in immediate urgent bail filings.",
      cyber: "In case of online transaction theft or digital fraud, immediately: 1. Dial '1930' to lock the recipient account. 2. Fetch transaction IDs and register an official complaint on 'cybercrime.gov.in'. 3. Save chat logs, emails, and bank notifications. We assist in cyber litigation and formal consumer complaints.",
      divorce: "Procedure for Divorce by Mutual Consent (Sec 13B of HM Act): 1. Joint petition filing outlining asset division and maintenance settlement. 2. Recording Statements of both parties. 3. 6-18 month cool-off cooling period (can be waived under Supreme Court guidelines for genuine urgency). 4. Final motion hearing and Decree. We represent and draft secure settlement covenants.",
      fir: "If a false or compromised FIR is filed, you can: 1. Approach the High Court for FIR Quashing under Section 482 of CrPC. 2. Seek Anticipatory Bail to prevent arrest. 3. Maintain log facts, logs, and witness statements. Secure immediate legal advice.",
      default: "I have recorded your legal matter. For specific analysis, Advocate Akhand Pandey is available for private evaluations. Please book an appointment using our Consultation tab or use the Emergency Action line."
    }
  },
  hi: {
    welcome: "नमस्कार, मैं एडवोकेट अखंड पांडे एंड एसोसिएट्स का एआई कानूनी सहायक हूं। मैं अदालती प्रक्रियाओं, जमानत अधिकारों और कानूनी दस्तावेजों पर जानकारी दे सकता हूं। मैं आपकी क्या सहायता करूं?",
    placeholder: "जमानत, तलाक, एफआईआर, ऑनलाइन धोखाधड़ी के बारे में पूछें...",
    ctaText: "क्या आपको अदालत में पेशेवर वकालत की आवश्यकता है?",
    ctaBtn: "चैंबर अपॉइंटमेंट बुक करें",
    typing: "चैंबर एआई मूल्यांकन कर रहा है...",
    suggestions: [
      { trigger: "जमानत अधिकार", text: "अग्रिम या नियमित जमानत कैसे मिलती है?" },
      { trigger: "साइबर धोखाधड़ी", text: "साइबर फ्रॉड के तुरंत बाद क्या करें?" },
      { trigger: "तलाक प्रक्रिया", text: "आपसी तलाक की क्या प्रक्रिया है?" },
      { trigger: "एफआईआर समाधान", text: "झूठी एफआईआर के खिलाफ क्या उपाय हैं?" }
    ],
    responses: {
      bail: "सीआरपीसी की धारा 438 (बीएनएसएस की धारा 482) के तहत, यदि किसी गैर-जमानती अपराध में गिरफ्तारी की आशंका हो, तो आप सत्र न्यायालय या उच्च न्यायालय से अग्रिम जमानत ले सकते हैं। गिरफ्तारी के बाद नियमित जमानत (धारा 439) के लिए आवेदन किया जाता है। हमारा चैंबर त्वरित ज़मानत याचिकाओं के लिए प्रसिद्ध है।",
      cyber: "साइबर चोरी के तुरंत बाद: 1. लेनदेन रोकने के लिए '1930' पर कॉल करें। 2. सभी ट्रांजैक्शन आईडी सुरक्षित रखें और 'cybercrime.gov.in' पर आधिकारिक शिकायत दर्ज करें। 3. व्हाट्सएप/ईमेल वार्तालाप के स्क्रीनशॉट सहेजें। हम साइबर मुकदमेबाजी में सहायता प्रदान करते हैं।",
      divorce: "आपसी सहमति से तलाक (HMA धारा 13B): 1. संपत्ति बंटवारे और बच्चों के मुद्दों के निपटारे के साथ संयुक्त याचिका दायर करना। 2. बयानों का पंजीकरण। 3. 6-18 महीने की प्रतीक्षा अवधि (जिसे सुप्रीम कोर्ट के आदेश से विशेष स्थितियों में हटाया जा सकता है)। 4. अंतिम सुनवाई और तलाक डिक्री।",
      fir: "यदि झूठी एफआईआर की गई हो: 1. एफआईआर रद्द (Quashing) कराने के लिए सीआरपीसी की धारा 482 के तहत हाई कोर्ट का रुख करें। 2. गिरफ्तारी से बचने के लिए अग्रिम जमानत याचिका दायर करें। 3. गवाहों और सबूतों को संभाल कर रखें। तुरंत कानूनी सहायता लें।",
      default: "मैंने आपकी कानूनी समस्या दर्ज कर ली है। आपके केस के सटीक विश्लेषण के लिए, एडवोकेट अखंड पांडे निजी तौर पर उपलब्ध हैं। कृपया अपॉइंटमेंट लें या आपातकालीन हेल्प लाइन का उपयोग करें।"
    }
  }
};

export default function AIChatbot({ lang }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  
  const systemData = SYSTEM_LEGAL_DATABANK[lang] || SYSTEM_LEGAL_DATABANK.en;

  useEffect(() => {
    // Reset welcome message when language changes
    setMessages([
      { id: 'welcome', text: systemData.welcome, sender: 'bot' }
    ]);
  }, [lang, systemData.welcome]);

  useEffect(() => {
    // Scroll components
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const processResponse = (userInput) => {
    const text = userInput.toLowerCase();
    let responseText = systemData.responses.default;

    if (text.includes('bail') || text.includes('freedom') || text.includes('arrest') || text.includes('जमानत') || text.includes('गिरफ्ता')) {
      responseText = systemData.responses.bail;
    } else if (text.includes('cyber') || text.includes('fraud') || text.includes('online') || text.includes('साइबर') || text.includes('धोखा')) {
      responseText = systemData.responses.cyber;
    } else if (text.includes('divorce') || text.includes('custody') || text.includes('marriage') || text.includes('तलाक') || text.includes('शादी')) {
      responseText = systemData.responses.divorce;
    } else if (text.includes('fir') || text.includes('false') || text.includes('police') || text.includes('एफ आई आर') || text.includes('पुलिस')) {
      responseText = systemData.responses.fir;
    }

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        text: responseText,
        sender: 'bot'
      }]);
    }, 1200);
  };

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;

    // Push User message
    const userMsg = {
      id: Date.now().toString(),
      text: textToSend,
      sender: 'user'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    processResponse(textToSend);
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: 'fixed',
            bottom: '96px', // float slightly above WhatsApp button
            right: '24px',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-secondary)',
            border: '2px solid var(--color-gold)',
            color: 'var(--color-gold)',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5), 0 0 15px var(--color-gold-glow)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 998,
            transition: 'var(--transition-smooth)',
            animation: 'borderGlow 5s infinite'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.08) translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.6), 0 0 25px var(--color-gold)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.5), 0 0 15px var(--color-gold-glow)';
          }}
          title="AI Legal Assistant"
        >
          <Bot size={26} />
        </button>
      )}

      {/* Chat Drawer Interface */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '380px',
          height: '600px',
          maxHeight: 'calc(100vh - 48px)',
          maxWidth: 'calc(100vw - 48px)',
          backgroundColor: 'var(--bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: '8px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px var(--color-gold-glow)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 998,
          overflow: 'hidden',
          animation: 'fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          fontFamily: 'var(--font-body)'
        }}>
          {/* Header */}
          <div style={{
            padding: '16px 20px',
            backgroundColor: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-gold-glow)',
                border: '1px solid var(--color-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-gold)'
              }}>
                <Bot size={18} />
              </div>
              <div>
                <h4 style={{
                  color: 'var(--color-text-main)',
                  fontSize: '14px',
                  fontWeight: 600,
                  margin: 0,
                  fontFamily: 'var(--font-body)'
                }}>APA AI Legal Guide</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                  <span style={{ width: '6px', height: '6px', backgroundColor: '#25d366', borderRadius: '50%' }}></span>
                  <span style={{ fontSize: '10px', color: 'var(--color-text-dark)' }}>Online / Adv. Consultation Assistant</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-text-dark)',
                cursor: 'pointer',
                padding: '4px'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-gold)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-dark)'}
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Hub */}
          <div style={{
            flex: 1,
            padding: '20px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            backgroundColor: 'var(--bg-primary)'
          }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  gap: '8px',
                  flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
                  alignItems: 'flex-start',
                  animation: 'fadeIn 0.25s ease'
                }}
              >
                {/* Icon */}
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: msg.sender === 'user' ? 'var(--bg-tertiary)' : 'var(--color-gold-glow)',
                  border: `1px solid ${msg.sender === 'user' ? 'var(--color-border)' : 'var(--color-gold)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: msg.sender === 'user' ? 'var(--color-text-muted)' : 'var(--color-gold)',
                  flexShrink: 0
                }}>
                  {msg.sender === 'user' ? <User size={13} /> : <Bot size={13} />}
                </div>

                {/* Text Body */}
                <div style={{
                  maxWidth: '75%',
                  backgroundColor: msg.sender === 'user' ? 'var(--bg-secondary)' : 'var(--bg-card)',
                  border: '1.5px solid var(--color-border)',
                  padding: '12px 14px',
                  borderRadius: '6px',
                  color: 'var(--color-text-main)',
                  fontSize: '13px',
                  lineHeight: '1.5',
                  whiteSpace: 'pre-line'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-gold-glow)',
                  border: '1px solid var(--color-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-gold)'
                }}>
                  <Bot size={13} />
                </div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--color-text-muted)',
                  fontStyle: 'italic'
                }}>
                  {systemData.typing}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions list */}
          {messages.length === 1 && (
            <div style={{
              padding: '12px 20px',
              backgroundColor: 'var(--bg-secondary)',
              borderTop: '1px solid var(--color-border)'
            }}>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px'
              }}>
                {systemData.suggestions.map((sug, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(sug.text)}
                    style={{
                      background: 'none',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-muted)',
                      padding: '6px 12px',
                      borderRadius: '16px',
                      fontSize: '11px',
                      cursor: 'pointer',
                      transition: 'var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-gold)';
                      e.currentTarget.style.color = 'var(--color-gold)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-border)';
                      e.currentTarget.style.color = 'var(--color-text-muted)';
                    }}
                  >
                    {sug.trigger}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Direct CTA consultation Banner */}
          {messages.length > 2 && (
            <div style={{
              padding: '12px 20px',
              backgroundColor: 'var(--bg-secondary)',
              borderTop: '1px solid var(--color-border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{systemData.ctaText}</span>
              <Link
                to="/consultation"
                onClick={() => setIsOpen(false)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: 'var(--color-gold)',
                  fontSize: '12px',
                  fontWeight: 650,
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
              >
                {systemData.ctaBtn} <ArrowRight size={12} />
              </Link>
            </div>
          )}

          {/* Input Box */}
          <div style={{
            padding: '16px 20px',
            backgroundColor: 'var(--bg-secondary)',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            gap: '10px'
          }}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSend(inputValue); }}
              placeholder={systemData.placeholder}
              style={{
                flex: 1,
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-main)',
                padding: '10px 14px',
                borderRadius: '4px',
                fontSize: '13px',
                outline: 'none'
              }}
            />
            <button
              onClick={() => handleSend(inputValue)}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '4px',
                backgroundColor: 'var(--color-gold)',
                border: 'none',
                color: '#000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-gold-bright)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-gold)'}
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
