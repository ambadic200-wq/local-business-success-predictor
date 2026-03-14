import React, { useState, useContext, useRef, useEffect } from 'react';
import { AppContext } from '../App';

const LandingPage = ({ onAnalyze, navTo, startEvaluate }) => {
  const { language } = useContext(AppContext);
  const [businessIdea, setBusinessIdea] = useState('');
  const [locality, setLocality] = useState('');
  const [budget, setBudget] = useState('');
  const [experience, setExperience] = useState('');
  const [audience, setAudience] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    if (startEvaluate && formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [startEvaluate]);

  const handleEvaluateClick = () => {
    navTo('evaluate');
  };

  const handleExploreClick = () => {
    navTo('opportunities');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (businessIdea.trim() && locality.trim() && budget && experience && audience) {
      setIsSubmitting(true);
      setTimeout(() => {
        onAnalyze({ businessIdea, locality, budget, experience, audience });
        setIsSubmitting(false);
      }, 1500);
    }
  };

  const content = {
    en: {
      pillTitle: 'AI-Powered Business Insights',
      title: 'Predict Your Business Success Before You Start',
      subtitle: 'Get data-driven insights on business viability, competition analysis, and revenue projections for your locality. Empower your entrepreneurial journey with AI.',
      evalBtn: 'Evaluate Your Idea →',
      exploreBtn: 'Explore Opportunities',
      
      formTitle: 'Analyze Your Idea',
      ideaLabel: 'What is your business idea?',
      ideaPlaceholder: 'e.g., Organic Coffee Shop, Hardware Store...',
      localityLabel: 'Where do you want to start?',
      localityPlaceholder: 'e.g., Downtown Market, MG Road...',
      budgetLabel: 'Estimated Capital Budget',
      budgetOptions: {
        'low': 'Less than ₹1 Lakh',
        'med': '₹1 Lakh - ₹5 Lakhs',
        'high': 'More than ₹5 Lakhs'
      },
      expLabel: 'Your Business Experience',
      expOptions: {
        'none': 'First-time Entrepreneur',
        'some': '1-3 Years Experience',
        'pro': '3+ Years / Serial Entrepreneur'
      },
      audLabel: 'Primary Target Audience',
      audOptions: {
        'youth': 'Youth & Students',
        'women': 'Women / Beauty / Lifestyle',
        'families': 'Families / General',
        'b2b': 'B2B (Other Businesses)'
      },
      selectDefault: 'Select an option...',
      buttonText: 'Analyze Viability',
      analyzing: 'Analyzing Local Data...'
    },
    hi: {
      pillTitle: 'एआई-पावर्ड बिजनेस इनसाइट्स',
      title: 'शुरू करने से पहले अपनी व्यावसायिक सफलता की भविष्यवाणी करें',
      subtitle: 'अपने इलाके के लिए व्यावसायिक व्यवहार्यता, प्रतिस्पर्धा विश्लेषण और राजस्व अनुमानों पर डेटा-संचालित अंतर्दृष्टि प्राप्त करें। एआई के साथ अपनी उद्यमशीलता की यात्रा को सशक्त बनाएं।',
      evalBtn: 'अपने विचार का मूल्यांकन करें →',
      exploreBtn: 'अवसर खोजें',
      
      formTitle: 'अपने विचार का विश्लेषण करें',
      ideaLabel: 'आपका व्यापार विचार क्या है?',
      ideaPlaceholder: 'उदा., ऑर्गेनिक कॉफी शॉप, हार्डवेयर स्टोर...',
      localityLabel: 'आप कहाँ शुरू करना चाहते हैं?',
      localityPlaceholder: 'उदा., मुख्य बाज़ार, एमजी रोड...',
      budgetLabel: 'अनुमानित पूंजी बजट',
      budgetOptions: {
        'low': '₹1 लाख से कम',
        'med': '₹1 लाख - ₹5 लाख',
        'high': '₹5 लाख से अधिक'
      },
      expLabel: 'आपका व्यावसायिक अनुभव',
      expOptions: {
        'none': 'पहली बार उद्यमी',
        'some': '1-3 साल का अनुभव',
        'pro': '3+ साल का अनुभव'
      },
      audLabel: 'लक्षित दर्शक',
      audOptions: {
        'youth': 'युवा और छात्र',
        'women': 'महिलाएं और लाइफस्टाइल',
        'families': 'परिवार / सामान्य',
        'b2b': 'B2B (अन्य व्यवसाय)'
      },
      selectDefault: 'एक विकल्प चुनें...',
      buttonText: 'संभावना का विश्लेषण करें',
      analyzing: 'स्थानीय डेटा का विश्लेषण हो रहा है...'
    }
  };

  const t = content[language];

  return (
    <div className="landing-page animate-fade-in" style={{ padding: '2rem 0', width: '100%' }}>
      
      {/* Hero Section matching the mockup (only show if not just evaluating) */}
      {!startEvaluate && (
        <div className="hero-section" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '4rem', 
          alignItems: 'center', 
          marginTop: '2rem',
          marginBottom: '6rem'
        }}>
          <div className="hero-content animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'flex-start' }}>
            {/* Pill Badge */}
            <div className="animate-fade-in delay-100" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)', boxShadow: 'var(--shadow-sm)' }}>
              <span style={{ color: 'var(--accent-color)' }}>✨</span> {t.pillTitle}
            </div>
            
            <h1 className="animate-slide-up delay-200" style={{ fontSize: '3.5rem', color: '#111827', letterSpacing: '-0.02em', lineHeight: '1.1' }}>
              {t.title}
            </h1>
            
            <p className="animate-slide-up delay-300" style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', lineHeight: '1.6', maxWidth: '90%' }}>
              {t.subtitle}
            </p>
            
            <div className="animate-slide-up delay-400" style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={handleEvaluateClick} style={{ padding: '0.875rem 1.5rem', boxShadow: '0 0 20px rgba(245, 158, 11, 0.4)' }}>
                {t.evalBtn}
              </button>
              <button className="btn btn-outline" onClick={handleExploreClick} style={{ padding: '0.875rem 1.5rem', color: 'var(--text-primary)', borderColor: 'var(--border-color)', background: 'var(--surface-color)' }}>
                {t.exploreBtn}
              </button>
            </div>
          </div>
          
          <div className="hero-image-wrapper animate-float delay-200">
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: '-10%', background: 'radial-gradient(circle, var(--primary-color), transparent 70%)', opacity: 0.15, filter: 'blur(30px)', borderRadius: '50%', zIndex: -1 }}></div>
              <img 
                src="/market_scene.png" 
                alt="Bustling local shopping street" 
                style={{ width: '100%', height: 'auto', borderRadius: '1.5rem', boxShadow: 'var(--shadow-lg), 0 0 30px rgba(56, 189, 248, 0.2)', objectFit: 'cover', aspectRatio: '4/3', border: '1px solid var(--glass-border)' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Idea Input Form */}
      <div ref={formRef} className={`glass-panel ${startEvaluate ? 'animate-fade-in' : 'animate-slide-up delay-500'}`} style={{ padding: '3rem 2rem', textAlign: 'center', maxWidth: '800px', margin: startEvaluate ? '4rem auto' : '0 auto 4rem auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>{t.formTitle}</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div style={{ transition: 'transform 0.3s ease' }} onFocus={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onBlur={(e) => e.currentTarget.style.transform = 'none'}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>{t.ideaLabel}</label>
              <input 
                type="text" 
                className="input-field" 
                value={businessIdea}
                onChange={(e) => setBusinessIdea(e.target.value)}
                placeholder={t.ideaPlaceholder}
                required
              />
            </div>
            <div style={{ transition: 'transform 0.3s ease' }} onFocus={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onBlur={(e) => e.currentTarget.style.transform = 'none'}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>{t.localityLabel}</label>
              <input 
                type="text" 
                className="input-field" 
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder={t.localityPlaceholder}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '0.5rem' }}>
            <div style={{ transition: 'transform 0.3s ease' }} onFocus={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onBlur={(e) => e.currentTarget.style.transform = 'none'}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>{t.budgetLabel}</label>
              <select className="input-field" value={budget} onChange={(e) => setBudget(e.target.value)} required style={{ WebkitAppearance: 'none', background: 'white url("data:image/svg+xml;utf8,<svg fill=\'none\' stroke=\'%236B7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' viewBox=\'0 0 24 24\' width=\'16\' height=\'16\' xmlns=\'http://www.w3.org/2000/svg\'><polyline points=\'6 9 12 15 18 9\'/></svg>") no-repeat right 1rem center' }}>
                <option value="" disabled>{t.selectDefault}</option>
                <option value="low">{t.budgetOptions.low}</option>
                <option value="med">{t.budgetOptions.med}</option>
                <option value="high">{t.budgetOptions.high}</option>
              </select>
            </div>

            <div style={{ transition: 'transform 0.3s ease' }} onFocus={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onBlur={(e) => e.currentTarget.style.transform = 'none'}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>{t.expLabel}</label>
              <select className="input-field" value={experience} onChange={(e) => setExperience(e.target.value)} required style={{ WebkitAppearance: 'none', background: 'white url("data:image/svg+xml;utf8,<svg fill=\'none\' stroke=\'%236B7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' viewBox=\'0 0 24 24\' width=\'16\' height=\'16\' xmlns=\'http://www.w3.org/2000/svg\'><polyline points=\'6 9 12 15 18 9\'/></svg>") no-repeat right 1rem center' }}>
                <option value="" disabled>{t.selectDefault}</option>
                <option value="none">{t.expOptions.none}</option>
                <option value="some">{t.expOptions.some}</option>
                <option value="pro">{t.expOptions.pro}</option>
              </select>
            </div>

            <div style={{ transition: 'transform 0.3s ease' }} onFocus={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onBlur={(e) => e.currentTarget.style.transform = 'none'}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>{t.audLabel}</label>
              <select className="input-field" value={audience} onChange={(e) => setAudience(e.target.value)} required style={{ WebkitAppearance: 'none', background: 'white url("data:image/svg+xml;utf8,<svg fill=\'none\' stroke=\'%236B7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' viewBox=\'0 0 24 24\' width=\'16\' height=\'16\' xmlns=\'http://www.w3.org/2000/svg\'><polyline points=\'6 9 12 15 18 9\'/></svg>") no-repeat right 1rem center' }}>
                <option value="" disabled>{t.selectDefault}</option>
                <option value="youth">{t.audOptions.youth}</option>
                <option value="women">{t.audOptions.women}</option>
                <option value="families">{t.audOptions.families}</option>
                <option value="b2b">{t.audOptions.b2b}</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '1.5rem', width: '100%' }} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite', marginRight: '0.5rem' }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                {t.analyzing}
              </>
            ) : (
              t.buttonText
            )}
          </button>
        </form>
      </div>

      <style>{`
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
