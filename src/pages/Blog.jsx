import React, { useState } from 'react';
import { FileText, Calendar, User, ArrowLeft, ArrowRight } from 'lucide-react';
import { translations } from '../data/translations';

const BLOG_CONTENT_STORE = {
  en: [
    {
      id: 1,
      category: "Criminal Procedure",
      date: "July 02, 2026",
      title: "How to Secure Bail in Indian Courts: A Step-by-Step Overview",
      excerpt: "Understanding the difference between anticipatory bail, sessions bail, and transit bail under the Indian Penal Code and procedural laws.",
      body: "Securing bail is a fundamental protection of liberty guaranteed under Article 21 of the Indian Constitution. \n\n1. Anticipatory Bail (Sec 438 CrPC / Sec 482 BNSS): Filed when there is reasonable apprehension of arrest in a non-bailable case. It must be moved in the Sessions Court or the High Court. Once granted, if the police arrests you, you are instantly released on bail after presenting surety bonds.\n\n2. Regular Bail (Sec 437/439 CrPC): Filed after actual arrest. The accused must be presented before the Magistrate within 24 hours under Section 56. The application details that the accused will cooperate and is not a flight risk.\n\n3. Interim/Transit Bail: Granted for a temporary short window to allow transit to appropriate courts in other states without police arrest. Our chambers handle emergency bail listings."
    },
    {
      id: 2,
      category: "Family Disputes",
      date: "June 25, 2026",
      title: "Understanding Divorce Procedural Timelines & Mutual Consent Settlement",
      excerpt: "Explaining Section 13B of the Hindu Marriage Act, cooling periods, custody rights, and mutual covenants.",
      body: "A mutual divorce represents the least taxing path for spouses seeking partition. Under Section 13B of the Hindu Marriage Act, 1955, basic criteria apply:\n\n1. Spouses must have lived separately for at least one year.\n\n2. They must mutually settle maintenance alimony and child custody.\n\n3. First Motion: Joint petition is filed and statements are read before family courts.\n\n4. Second Motion: Fired after a 6-month cooling period (can be waived under genuine hardship by Supreme Court guidelines). This must be recorded before 18 months, leading to a decree. Proper drafting of terms is crucial to avoid future litigation."
    },
    {
      id: 3,
      category: "Cyber Fraud & Consumer Complaints",
      date: "June 19, 2026",
      title: "Digital Bank Frauds: Quick Steps to Lock Transaction Leakages",
      excerpt: "What to do in case of online fraud, the 1930 Helpline mandate, and court cases under IT Act Section 66.",
      body: "Online financial theft requires prompt action. Key protocols:\n\n1. Lock cards: Call your home branch or log on to mobile apps to freeze payments immediately.\n\n2. Reporting: Dial 1930 within the Golden Hour. It enables regulatory mechanisms to halt cash transfers between banking layers.\n\n3. Cyber Portal: Register transaction details at cybercrime.gov.in. Provide screenshot notifications.\n\n4. Remedies: If banks display negligence, consumers can approach District Consumer Commissions to request compensation under banking guidelines."
    }
  ],
  hi: [
    {
      id: 1,
      category: "आपराधिक प्रक्रिया",
      date: "जुलाई 02, 2026",
      title: "भारतीय न्यायालयों में जमानत कैसे प्राप्त करें: चरण-दर-चरण विवरण",
      excerpt: "भारतीय दंड संहिता और प्रक्रियात्मक कानूनों के तहत अग्रिम जमानत, सत्र जमानत और पारगमन जमानत के बीच अंतर को समझना।",
      body: "जमानत हासिल करना जीवन की स्वतंत्रता का मौलिक अधिकार है जो भारतीय संविधान के अनुच्छेद 21 के तहत सुरक्षित है।\n\n1. अग्रिम जमानत (धारा 438 सीआरपीसी / धारा 482 बीएनएसएस): तब दायर की जाती है जब गैर-जमानती मामले में गिरफ्तारी की आशंका होती है। इसे सत्र न्यायालय या उच्च न्यायालय में दायर किया जाना चाहिए।\n\n2. नियमित जमानत (धारा 437/439 सीआरपीसी): वास्तविक गिरफ्तारी के बाद दायर की जाती है। आरोपी को 24 घंटे के भीतर मजिस्ट्रेट के सामने पेश किया जाता है। आवेदन में यह दर्शाया जाता है कि आरोपी जांच में सहयोग करेगा।\n\n3. अंतरिम/पारगमन (Transit) जमानत: पुलिस गिरफ्तारी के बिना अन्य राज्यों की उचित अदालतों में जाने की अनुमति देने के लिए अस्थायी रूप से दी जाती है।"
    },
    {
      id: 2,
      category: "पारिवारिक विवाद",
      date: "जून 25, 2026",
      title: "आपसी सहमति से तलाक की प्रक्रिया और समयसीमा को समझना",
      excerpt: "हिंदू विवाह अधिनियम की धारा 13बी, प्रतीक्षा अवधि, बच्चों की कस्टडी और आपसी समझौतों की व्याख्या।",
      body: "आपसी सहमति से तलाक पति-पत्नी के लिए सबसे सरल कानूनी मार्ग है। हिंदू विवाह अधिनियम, 1955 की धारा 13बी के तहत बुनियादी मानदंड:\n\n1. दोनों पक्ष कम से कम एक वर्ष से अलग रह रहे हों।\n\n2. गुजारा भत्ता (Alimony) और कस्टडी के मुद्दों को पहले ही आपसी समझौते से तय करना होगा।\n\n3. पहला प्रस्ताव (First Motion): पारिवारिक अदालत के समक्ष संयुक्त याचिका दायर की जाती है।\n\n4. दूसरा प्रस्ताव (Second Motion): 6 महीने की प्रतीक्षा अवधि के बाद दायर किया जाता है। यह अंतिम डिक्री का मार्ग प्रशस्त करता है।"
    },
    {
      id: 3,
      category: "साइबर अपराध और उपभोक्ता मामले",
      date: "जून 19, 2026",
      title: "डिजिटल बैंक धोखाधड़ी: वित्तीय नुकसान को रोकने के लिए त्वरित कदम",
      excerpt: "ऑनलाइन धोखाधड़ी के मामले में शिकायत कैसे करें, 1930 हेल्पलाइन का उपयोग और साइबर न्यायशास्त्र।",
      body: "ऑनलाइन वित्तीय धोखाधड़ी के मामलों में तत्काल प्रतिक्रिया की आवश्यकता होती है:\n\n1. कार्ड ब्लॉक करें: तुरंत बैंक ऐप या कस्टमर केयर के माध्यम से सभी लेन-देन रोकें।\n\n2. रिपोर्टिंग: पहले घंटे के भीतर हेल्पलाइन '1930' डायल करें। यह बैंकों में धनराशि को फ्रीज करने में मदद करता है।\n\n3. साइबर पोर्टल: cybercrime.gov.in पर आधिकारिक शिकायत दर्ज करें। स्क्रीनशॉट अपलोड करें।\n\n4. उपभोक्ता निवारण: यदि बैंक लापरवाही बरतते हैं, तो मुआवजा पाने के लिए उपभोक्ता फोरम से संपर्क किया जा सकता है।"
    }
  ]
};

export default function Blog({ lang }) {
  const t = translations[lang];
  const [selectedArticle, setSelectedArticle] = useState(null);

  const posts = BLOG_CONTENT_STORE[lang] || BLOG_CONTENT_STORE.en;

  return (
    <div style={{ padding: '80px 0', animation: 'fadeIn 0.5s ease' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        
        {/* Full Article Reading view overlays */}
        {selectedArticle ? (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <button
              onClick={() => setSelectedArticle(null)}
              style={{
                background: 'none',
                border: '1px solid var(--color-border)',
                color: 'var(--color-gold)',
                padding: '8px 16px',
                borderRadius: '3px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '40px',
                fontSize: '12px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              <ArrowLeft size={14} /> Back to Insights
            </button>

            <article>
              <div style={{
                fontSize: '11px',
                color: 'var(--color-gold)',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginBottom: '12px'
              }}>
                {selectedArticle.category}
              </div>
              <h1 style={{ fontSize: '38px', color: '#fff', marginBottom: '20px', lineHeight: '1.2' }}>
                {selectedArticle.title}
              </h1>
              
              <div style={{
                display: 'flex',
                gap: '24px',
                fontSize: '13px',
                color: 'var(--color-text-dark)',
                marginBottom: '40px',
                borderBottom: '1px solid var(--color-border)',
                paddingBottom: '20px'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} /> {selectedArticle.date}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <User size={14} /> Advocate Akhand Pandey
                </span>
              </div>

              <div style={{
                color: 'var(--color-text-main)',
                fontSize: '15px',
                lineHeight: '1.9',
                whiteSpace: 'pre-line'
              }}>
                {selectedArticle.body}
              </div>
            </article>
          </div>
        ) : (
          /* Blog Grid List */
          <div>
            <div className="text-center" style={{ marginBottom: '60px' }}>
              <h1 style={{ fontSize: '42px', color: '#fff', marginBottom: '16px' }}>{t.blogTitle}</h1>
              <div style={{ width: '80px', height: '2px', backgroundColor: 'var(--color-gold)', margin: '0 auto', marginBottom: '20px' }}></div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
                {t.blogSub}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              {posts.map((post) => (
                <div key={post.id} style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '4px',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    fontSize: '11px',
                    color: 'var(--color-gold)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    marginBottom: '12px'
                  }}>
                    <span>{post.category}</span>
                    <span style={{ color: 'var(--color-text-dark)' }}>{post.date}</span>
                  </div>

                  <h3 style={{
                    fontSize: '22px',
                    color: '#fff',
                    marginBottom: '12px',
                    lineHeight: '1.3',
                    fontFamily: 'var(--font-heading)'
                  }}>{post.title}</h3>

                  <p style={{
                    fontSize: '13px',
                    color: 'var(--color-text-muted)',
                    lineHeight: '1.7',
                    marginBottom: '20px'
                  }}>{post.excerpt}</p>

                  <button
                    onClick={() => setSelectedArticle(post)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-gold)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      padding: 0
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#fff'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--color-gold)'}
                  >
                    {t.readArticleBtn} <ArrowRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
