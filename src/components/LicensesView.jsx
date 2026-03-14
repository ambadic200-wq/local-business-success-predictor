import React, { useContext, useState } from 'react';
import { AppContext } from '../App';

const LicensesView = () => {
  const { language } = useContext(AppContext);
  const [businessType, setBusinessType] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [searchedType, setSearchedType] = useState('');

  const mockBackendCall = (type) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerType = type.toLowerCase();
        let licenses = [];
        
        if (lowerType.includes('restaurant') || lowerType.includes('food') || lowerType.includes('cafe')) {
          licenses = ['pan', 'tan', 'fssai', 'shop', 'gst', 'msme', 'fire', 'eating_house', 'music', 'trade', 'professional', 'pf'];
        } else if (lowerType.includes('tech') || lowerType.includes('software') || lowerType.includes('it')) {
          licenses = ['pan', 'tan', 'shop', 'gst', 'msme', 'dpiit', 'professional', 'pf', 'esic', 'trade', 'fire'];
        } else if (lowerType.includes('clothing') || lowerType.includes('retail') || lowerType.includes('store') || lowerType.includes('boutique')) {
          licenses = ['pan', 'tan', 'shop', 'trade', 'gst', 'msme', 'professional', 'pf', 'esic', 'fire', 'import_export'];
        } else if (lowerType.includes('clinic') || lowerType.includes('health') || lowerType.includes('pharmacy')) {
          licenses = ['pan', 'tan', 'clinical', 'biomedical', 'shop', 'trade', 'gst', 'msme', 'professional', 'fire', 'pollution', 'pf'];
        } else {
           // Generic fallback for any other string
           licenses = ['pan', 'tan', 'shop', 'msme', 'gst', 'trade', 'professional', 'pf', 'esic', 'fire', 'pollution'];
        }
        resolve(licenses);
      }, 1200);
    });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!businessType.trim()) return;
    
    setIsAnalyzing(true);
    setResults(null);
    setSearchedType(businessType);
    const neededLicenses = await mockBackendCall(businessType);
    setResults(neededLicenses);
    setIsAnalyzing(false);
  };

  const licenseDefinitions = {
    en: {
      pan: { title: 'Business PAN Card', desc: 'Permanent Account Number mandatory for all financial transactions and tax filing.', duration: 'Permanent.', icon: '💳' },
      tan: { title: 'TAN Registration', desc: 'Tax Deduction and Collection Account Number required if you deduct TDS from employees or vendors.', duration: 'Permanent.', icon: '📑' },
      fssai: { title: 'FSSAI License', desc: 'Absolute mandatory requirement for any business involved in manufacturing, processing, or selling food products.', duration: 'Valid for 1-5 years.', icon: '🍽️' },
      shop: { title: 'Shop and Establishment Act', desc: 'Basic registration required for all shops and commercial establishments within 30 days of commencing business operations.', duration: '1-5 years depending on state.', icon: '🏬' },
      trade: { title: 'Trade License', desc: 'Issued by the local municipality to ensure safety guidelines are followed. Crucial for manufacturing or retail.', duration: 'Annual renewal.', icon: '📜' },
      gst: { title: 'GST Registration', desc: 'Mandatory if annual turnover exceeds ₹40 Lakhs (goods) or ₹20 Lakhs (services), or for inter-state supply.', duration: 'Permanent (requires filing).', icon: '📊' },
      msme: { title: 'Udyam / MSME Registration', desc: 'Optional but recommended to get government subsidies, cheaper bank loans, and protection against delayed payments.', duration: 'Permanent.', icon: '🏭' },
      fire: { title: 'Fire Safety NOC', desc: 'No Objection Certificate from the local fire department ensuring the premises meets safety standards.', duration: 'Annual renewal.', icon: '🧯' },
      dpiit: { title: 'DPIIT Startup Recognition', desc: 'Required to avail Startup India benefits such as tax exemptions and easier compliance.', duration: 'Valid up to 10 years.', icon: '🚀' },
      clinical: { title: 'Clinical Establishment Registration', desc: 'Required under the Clinical Establishments Act for running a medical facility.', duration: 'State-specific.', icon: '🏥' },
      biomedical: { title: 'Bio-Medical Waste Authorization', desc: 'Mandatory for institutions generating medical waste to ensure safe disposal.', duration: 'State-specific.', icon: '☣️' },
      professional: { title: 'Professional Tax Registration', desc: 'Mandatory state-level tax for any business employing people who earn a salary.', duration: 'State-specific rules.', icon: '💼' },
      pf: { title: 'EPF Registration', desc: 'Employees Provident Fund registration mandatory if your business has 20 or more employees.', duration: 'Permanent.', icon: '💰' },
      esic: { title: 'ESIC Registration', desc: 'Employee State Insurance Corporation registration mandatory for businesses with 10 or more employees.', duration: 'Permanent.', icon: '⚕️' },
      pollution: { title: 'Pollution Control Board Clearance', desc: 'Consent to Establish (CTE) and Consent to Operate (CTO) for businesses generating waste or emissions.', duration: 'Valid for 1-5 years.', icon: '🌲' },
      import_export: { title: 'Import Export Code (IEC)', desc: 'Mandatory if your business involves importing goods into India or exporting outside of India.', duration: 'Permanent.', icon: '🚢' },
      eating_house: { title: 'Eating House License', desc: 'Issued by the City Police for any establishment where food or drinks are served to the general public.', duration: 'Valid for 3 years.', icon: '🍜' },
      music: { title: 'Music License (PPL/IPRS)', desc: 'Required if you play pre-recorded music or have live performances on your commercial premises.', duration: 'Annual renewal.', icon: '🎵' }
    },
    hi: {
      pan: { title: 'बिजनेस पैन कार्ड', desc: 'सभी वित्तीय लेनदेन और कर दाखिल करने के लिए स्थायी खाता संख्या अनिवार्य है।', duration: 'स्थायी।', icon: '💳' },
      tan: { title: 'टैन पंजीकरण', desc: 'यदि आप कर्मचारियों या वेंडरों से टीडीएस काटते हैं तो टैक्स कटौती और संग्रह खाता संख्या आवश्यक है।', duration: 'स्थायी।', icon: '📑' },
      fssai: { title: 'FSSAI लाइसेंस', desc: 'खाद्य उत्पादों के विनिर्माण, प्रसंस्करण या बिक्री में शामिल किसी भी व्यवसाय के लिए पूर्ण अनिवार्य आवश्यकता।', duration: '1-5 वर्षों के लिए वैध।', icon: '🍽️' },
      shop: { title: 'दुकान और स्थापना अधिनियम', desc: 'व्यावसायिक संचालन शुरू करने के 30 दिनों के भीतर सभी दुकानों और वाणिज्यिक प्रतिष्ठानों के लिए बुनियादी पंजीकरण आवश्यक है।', duration: 'राज्य के आधार पर 1-5 वर्षों के लिए वैध।', icon: '🏬' },
      trade: { title: 'व्यापार लाइसेंस', desc: 'सुरक्षा दिशानिर्देशों का पालन सुनिश्चित करने के लिए स्थानीय नगर पालिका द्वारा जारी किया जाता है।', duration: 'वार्षिक नवीनीकरण आवश्यक है।', icon: '📜' },
      gst: { title: 'जीएसटी पंजीकरण', desc: 'यदि वार्षिक कारोबार ₹40 लाख (माल) या ₹20 लाख (सेवाओं) से अधिक है, या अंतर-राज्य आपूर्ति के लिए अनिवार्य है।', duration: 'स्थायी (रिटर्न दाखिल करना)।', icon: '📊' },
      msme: { title: 'उद्यम / एमएसएमई पंजीकरण', desc: 'सरकारी सब्सिडी और सस्ते बैंक ऋण प्राप्त करने के लिए अत्यधिक अनुशंसित।', duration: 'स्थायी।', icon: '🏭' },
      fire: { title: 'अग्नि सुरक्षा एनओसी', desc: 'अग्निशमन विभाग से अनापत्ति प्रमाण पत्र जो सुनिश्चित करता है कि परिसर सुरक्षा मानकों को पूरा करता है।', duration: 'वार्षिक नवीनीकरण।', icon: '🧯' },
      dpiit: { title: 'DPIIT स्टार्टअप मान्यता', desc: 'स्टार्टअप इंडिया के लाभों जैसे कर छूट का लाभ उठाने के लिए आवश्यक है।', duration: 'अधिकतम 10 वर्षों तक वैध।', icon: '🚀' },
      clinical: { title: 'नैदानिक ​​स्थापना पंजीकरण', desc: 'चिकित्सा सुविधा चलाने के लिए नैदानिक ​​स्थापना अधिनियम के तहत आवश्यक है।', duration: 'राज्य विशिष्ट वैधता।', icon: '🏥' },
      biomedical: { title: 'बायो-मेडिकल वेस्ट प्राधिकरण', desc: 'चिकित्सा अपशिष्ट उत्पन्न करने वाले संस्थानों के लिए सुरक्षित निपटान हेतु अनिवार्य।', duration: 'राज्य विशिष्ट वैधता।', icon: '☣️' },
      professional: { title: 'व्यावसायिक कर पंजीकरण', desc: 'वेतन पाने वाले लोगों को रोजगार देने वाले किसी भी व्यवसाय के लिए अनिवार्य राज्य-स्तरीय कर।', duration: 'राज्य-विशिष्ट नियम।', icon: '💼' },
      pf: { title: 'ईपीएफ पंजीकरण', desc: 'कर्मचारी भविष्य निधि पंजीकरण अनिवार्य है यदि आपके व्यवसाय में 20 या अधिक कर्मचारी हैं।', duration: 'स्थायी।', icon: '💰' },
      esic: { title: 'ईएसआईसी पंजीकरण', desc: '10 या अधिक कर्मचारियों वाले व्यवसायों के लिए कर्मचारी राज्य बीमा निगम पंजीकरण अनिवार्य है।', duration: 'स्थायी।', icon: '⚕️' },
      pollution: { title: 'प्रदूषण नियंत्रण बोर्ड क्लीयरेंस', desc: 'अपशिष्ट या उत्सर्जन उत्पन्न करने वाले व्यवसायों के लिए स्थापना की सहमति (CTE) और संचालन की सहमति (CTO)।', duration: '1-5 वर्षों के लिए वैध।', icon: '🌲' },
      import_export: { title: 'आयात निर्यात कोड (IEC)', desc: 'यदि आपके व्यवसाय में आयात या निर्यात शामिल है तो अनिवार्य है।', duration: 'स्थायी।', icon: '🚢' },
      eating_house: { title: 'ईटिंग हाउस लाइसेंस', desc: 'सिटी पुलिस द्वारा जारी किया जाता है।', duration: '3 वर्षों के लिए वैध।', icon: '🍜' },
      music: { title: 'संगीत लाइसेंस', desc: 'यदि आप व्यावसायिक परिसर में संगीत बजाते हैं तो आवश्यक है।', duration: 'वार्षिक नवीनीकरण।', icon: '🎵' }
    }
  };

  const content = {
    en: {
      title: 'License & Documentation Guide',
      subtitle: 'Get comprehensive information about required licenses and legal documentation for your business',
      inputLabel: 'Business Type',
      placeholder: 'e.g., Restaurant, Clothing Store, Tech Startup',
      buttonTxt: 'Get License Information',
      analyzingTxt: 'Analyzing Requirements...',
      resultsTitle: 'Required Licenses for'
    },
    hi: {
      title: 'लाइसेंस और दस्तावेज़ीकरण गाइड',
      subtitle: 'अपने व्यवसाय के लिए आवश्यक लाइसेंस और कानूनी दस्तावेजों के बारे में व्यापक जानकारी प्राप्त करें',
      inputLabel: 'व्यवसाय का प्रकार',
      placeholder: 'उदा., रेस्तरां, कपड़ों की दुकान, टेक स्टार्टअप',
      buttonTxt: 'लाइसेंस की जानकारी प्राप्त करें',
      analyzingTxt: 'आवश्यकताओं का विश्लेषण किया जा रहा है...',
      resultsTitle: 'के लिए आवश्यक लाइसेंस'
    }
  };

  const t = content[language];
  const dict = licenseDefinitions[language];

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0 6rem 0', maxWidth: '800px', margin: '0 auto' }}>
      
      {/* Header section matching mockup exactly */}
      <div className="animate-slide-up" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', color: '#111827', letterSpacing: '-0.03em' }}>
          {t.title}
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#6B7280', margin: '0 auto' }}>
          {t.subtitle}
        </p>
      </div>

      {/* Search Form Card matching mockup */}
      <div className="glass-panel animate-scale-in delay-100" style={{ padding: '2rem', border: '1px solid #E5E7EB', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontSize: '1rem', fontWeight: '500', color: '#374151' }}>
              {t.inputLabel}
            </label>
            <input 
              type="text" 
              className="input-field" 
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              placeholder={t.placeholder}
              required
              style={{ background: '#FFFFFF', color: '#000000', border: '1px solid #E5E7EB', padding: '1rem', fontSize: '1rem', outline: 'none' }}
            />
          </div>
          
          <button 
            type="submit" 
            disabled={isAnalyzing}
            style={{ 
              background: '#8FBC9B', // More muted lighter green from the mockup design
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              padding: '1rem',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: isAnalyzing ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s ease',
              opacity: isAnalyzing ? '0.7' : '1'
            }}>
            {isAnalyzing ? (
              <>
                <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite' }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                {t.analyzingTxt}
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                {t.buttonTxt}
              </>
            )}
          </button>
        </form>
      </div>

      {/* Empty State / Large Faded File Icon matching mockup */}
      {!results && !isAnalyzing && (
        <div className="animate-fade-in delay-200" style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem', opacity: '0.2' }}>
           <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
        </div>
      )}

      {/* Results Section */}
      {results && !isAnalyzing && (
        <div className="animate-slide-up" style={{ marginTop: '3rem' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>
            {t.resultsTitle} <span className="text-gradient">"{searchedType}"</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {results.map((key, idx) => {
              const cat = dict[key];
              return (
                <div key={idx} className="glass-panel animate-scale-in" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start', animationDelay: `${idx * 100}ms` }}>
                  <div style={{ fontSize: '2rem', background: 'var(--surface-hover)', padding: '0.75rem', borderRadius: 'var(--radius-lg)' }}>
                    {cat.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{cat.title}</h4>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.5', fontSize: '0.95rem' }}>{cat.desc}</p>
                    <div style={{ display: 'inline-block', background: 'var(--primary-light)', color: 'var(--primary-hover)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: '600' }}>
                      ⏰ {cat.duration}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LicensesView;
