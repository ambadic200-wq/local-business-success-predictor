import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../App';

const OpportunitiesView = ({ navTo }) => {
  const { language } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState([]);

  // Massive list of mock opportunities
  const allShops = [
    { title: 'Specialty Health Cafe', desc: 'High demand for organic, dietary-specific (keto, vegan) fast-casual dining.', competition: 'Low', investment: '₹5,00,000 - ₹12,00,000', icon: '🥬', type: 'food' },
    { title: 'Cloud Kitchen Delivery', desc: 'Low overhead delivery-only models focusing on late-night or specialty cuisines.', competition: 'Medium', investment: '₹2,00,000 - ₹6,00,000', icon: '🍳', type: 'food' },
    { title: 'Eco-friendly Packaging Store', desc: 'B2B supply of biodegradable containers to local restaurants adapting to plastic bans.', competition: 'Low', investment: '₹3,00,000 - ₹8,00,000', icon: '📦', type: 'retail' },
    { title: 'Tech-Enabled Pet Grooming', desc: 'Mobile or standard pet grooming services with app-based scheduling.', competition: 'Low', investment: '₹4,00,000 - ₹10,00,000', icon: '🐕', type: 'service' },
    { title: 'Boutique Fitness Studio', desc: 'Small-scale yoga, pilates, or HIIT studio catering to specific fitness niches.', competition: 'Medium', investment: '₹8,00,000 - ₹15,00,000', icon: '🧘', type: 'health' },
    { title: 'Local Artisanal Bakery', desc: 'Sourdough, gluten-free, and custom cakes with a transparent kitchen.', competition: 'Medium', investment: '₹4,00,000 - ₹9,00,000', icon: '🥐', type: 'food' },
    { title: 'Co-working Cafe', desc: 'Cafe designed specifically for remote workers with high-speed internet and meeting pods.', competition: 'Low', investment: '₹10,00,000 - ₹18,00,000', icon: '💻', type: 'service' },
    { title: 'Electric Vehicle Charging Station & Lounge', desc: 'EV charging points combined with a small convenience store and lounge.', competition: 'Low', investment: '₹15,00,000 - ₹25,00,000', icon: '⚡', type: 'infrastructure' },
    { title: 'Zero Waste Grocery Store', desc: 'Bulk bin grocery where customers bring their own containers.', competition: 'Low', investment: '₹5,00,000 - ₹11,00,000', icon: '♻️', type: 'retail' },
    { title: 'Hyper-local Delivery Service', desc: 'App-based delivery for local stores to nearby residents within 3km.', competition: 'High', investment: '₹1,00,000 - ₹3,00,000', icon: '🛵', type: 'service' },
    { title: 'Smart Laundry Service', desc: 'App-enabled pickup and drop laundry and dry cleaning with eco-friendly solvents.', competition: 'Medium', investment: '₹6,00,000 - ₹10,00,000', icon: '🧺', type: 'service' },
    { title: 'Vintage & Thrift Boutique', desc: 'Curated second-hand clothing and accessories focusing on sustainable fashion.', competition: 'Low', investment: '₹2,00,000 - ₹5,00,000', icon: '👗', type: 'retail' },
    { title: 'Language & Skill Tutoring Center', desc: 'After-school or weekend classes focusing on coding, robotics, or foreign languages.', competition: 'Medium', investment: '₹3,00,000 - ₹6,00,000', icon: '📚', type: 'education' },
    { title: 'Plant Nursery & Urban Gardening', desc: 'Selling indoor plants, balcony garden setups, and gardening workshops.', competition: 'Low', investment: '₹1,50,000 - ₹4,00,000', icon: '🪴', type: 'retail' },
    { title: 'Elderly Care & Engagement Center', desc: 'Day care, social activities, and health monitoring for senior citizens.', competition: 'Low', investment: '₹7,00,000 - ₹14,00,000', icon: '🧓', type: 'service' }
  ];

  const content = {
    en: {
      title: 'High-Demand Opportunities by Locality',
      subtitle: 'Enter a locality to discover verified, data-driven business models with low competition specifically needed in that area.',
      searchLabel: 'Search by Locality',
      searchPlaceholder: 'e.g., Downtown, Sector 12, Main Street...',
      evaluateBtn: 'Evaluate an Idea',
      searching: 'Analyzing locality needs...',
      resultsFor: 'Recommended Shops Needed in:'
    },
    hi: {
      title: 'इलाके के आधार पर उच्च मांग वाले अवसर',
      subtitle: 'उस क्षेत्र में विशेष रूप से आवश्यक कम प्रतिस्पर्धा वाले सत्यापित, डेटा-संचालित व्यापार मॉडल खोजने के लिए एक इलाका दर्ज करें।',
      searchLabel: 'इलाके से खोजें',
      searchPlaceholder: 'उदा., डाउनटाउन, सेक्टर 12, मेन स्ट्रीट...',
      evaluateBtn: 'एक विचार का मूल्यांकन करें',
      searching: 'इलाके की जरूरतों का विश्लेषण हो रहा है...',
      resultsFor: 'में आवश्यक अनुशंसित दुकानें:'
    }
  };

  const ht = {
    'Specialty Health Cafe': 'स्पेशलिटी हेल्थ कैफे',
    'Cloud Kitchen Delivery': 'क्लाउड किचन डिलीवरी',
    'Eco-friendly Packaging Store': 'इको-फ्रेंडली पैकेजिंग स्टोर',
    'Tech-Enabled Pet Grooming': 'टेक-सक्षम पेट ग्रूमिंग',
    'Boutique Fitness Studio': 'बुटीक फिटनेस स्टूडियो',
    'Local Artisanal Bakery': 'स्थानीय कारीगर बेकरी',
    'Co-working Cafe': 'सह-कार्यशील कैफे',
    'Electric Vehicle Charging Station & Lounge': 'इलेक्ट्रिक वाहन चार्जिंग स्टेशन और लाउंज',
    'Zero Waste Grocery Store': 'ज़ीरो वेस्ट किराना स्टोर',
    'Hyper-local Delivery Service': 'हाइपर-लोकल डिलीवरी सेवा',
    'Smart Laundry Service': 'स्मार्ट लॉन्ड्री सेवा',
    'Vintage & Thrift Boutique': 'विंटेज और थ्रिफ्ट बुटीक',
    'Language & Skill Tutoring Center': 'भाषा और कौशल शिक्षण केंद्र',
    'Plant Nursery & Urban Gardening': 'पौधा नर्सरी और शहरी बागवानी',
    'Elderly Care & Engagement Center': 'बुजुर्ग देखभाल और जुड़ाव केंद्र'
  };

  const hc = {
    'Low': 'कम',
    'Medium': 'मध्यम',
    'High': 'अधिक'
  };

  useEffect(() => {
    // If empty, clear results
    if (!searchTerm.trim()) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    // Simulate search delay
    setIsSearching(true);
    const timer = setTimeout(() => {
      // Just shuffle and return 12 items for any locality to simulate personalized local data
      const shuffled = [...allShops].sort(() => 0.5 - Math.random());
      setResults(shuffled.slice(0, 12));
      setIsSearching(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const t = content[language];

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0 6rem 0', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="animate-slide-up" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{t.title}</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
          {t.subtitle}
        </p>
      </div>

      {/* Search Form Card matching LicensesView theme requirements */}
      <div className="glass-panel animate-scale-in delay-100" style={{ padding: '2rem', border: '1px solid #E5E7EB', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)', marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontSize: '1rem', fontWeight: '500', color: '#374151' }}>
              {t.searchLabel}
            </label>
            <input 
              type="text" 
              className="input-field" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.searchPlaceholder}
              style={{ background: '#FFFFFF', color: '#000000', border: '1px solid #E5E7EB', padding: '1rem', fontSize: '1rem', width: '100%', outline: 'none' }}
            />
          </div>
        </div>
      </div>

      {isSearching ? (
        <div className="animate-fade-in" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
          <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite', margin: '0 auto 1rem auto', display: 'block' }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
          {t.searching}
        </div>
      ) : results.length > 0 ? (
        <div className="animate-slide-up">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.75rem' }}>
            {t.resultsFor} <span className="text-gradient">"{searchTerm}"</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {results.map((cat, idx) => (
              <div key={idx} className="glass-panel animate-scale-in" style={{ padding: '2rem', animationDelay: `${(idx % 6) * 100}ms` }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{cat.icon}</div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                  {language === 'en' ? cat.title : ht[cat.title]}
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6', fontSize: '0.9rem' }}>{cat.desc}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Competition</div>
                    <div style={{ fontWeight: '600', fontSize: '0.9rem', color: cat.competition === 'Low' ? 'var(--success)' : cat.competition === 'High' ? 'var(--danger)' : 'var(--warning)' }}>
                      {language === 'en' ? cat.competition : hc[cat.competition]}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Estimated Inv.</div>
                    <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{cat.investment}</div>
                  </div>
                </div>
                
                <button className="btn btn-outline" onClick={() => navTo('evaluate')} style={{ width: '100%', marginTop: '1.5rem', padding: '0.5rem', fontSize: '0.9rem' }}>
                  {t.evaluateBtn}
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="animate-fade-in" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          {language === 'en' ? 'Start typing a locality to see what businesses are needed there!' : 'वहाँ कौन से व्यवसाय आवश्यक हैं यह देखने के लिए एक इलाका टाइप करना शुरू करें!'}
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

export default OpportunitiesView;
