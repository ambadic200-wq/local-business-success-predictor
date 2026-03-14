import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../App';
import LegalChatbot from './LegalChatbot';

const Dashboard = ({ ideaData, onBack }) => {
  const { language } = useContext(AppContext);
  const [score, setScore] = useState(0);
  const [showLicenses, setShowLicenses] = useState(false);
  const [dynamicLicenses, setDynamicLicenses] = useState([]);
  const [competitors, setCompetitors] = useState([]);
  const [metrics, setMetrics] = useState({
    customers: 0,
    competitors: 0,
    demand: 0,
  });

  // Initial Load & Mocked Animations
  useEffect(() => {
    let currentScore = 0;
    const targetScore = Math.floor(Math.random() * 30) + 65; // Mock score between 65-95
    
    // Mock detailed metrics
    const targetCustomers = Math.floor(Math.random() * 500) + 150;
    const targetCompetitors = Math.floor(Math.random() * 15) + 2;
    const targetDemand = Math.floor(Math.random() * 40) + 50;

    const interval = setInterval(() => {
      currentScore += 1;
      setScore(currentScore);
      setMetrics({
        customers: Math.floor((currentScore / targetScore) * targetCustomers),
        competitors: Math.floor((currentScore / targetScore) * targetCompetitors),
        demand: Math.floor((currentScore / targetScore) * targetDemand),
      });
      if (currentScore >= targetScore) clearInterval(interval);
    }, 20);

    // Mock Backend call for licenses based on Idea
    const fetchLicenses = async () => {
      const type = ideaData.businessIdea.toLowerCase();
      let licenses = [];
      if (type.includes('restaurant') || type.includes('food') || type.includes('cafe')) {
        licenses = ['FSSAI License', 'Trade License', 'Shop and Establishment', 'Fire Safety NOC', 'GST Registration'];
      } else if (type.includes('tech') || type.includes('software') || type.includes('it')) {
        licenses = ['Shop and Establishment', 'GST Registration', 'Udyam/MSME', 'DPIIT Startup Recognition'];
      } else if (type.includes('clothing') || type.includes('retail') || type.includes('store') || type.includes('boutique')) {
        licenses = ['Shop and Establishment', 'Trade License', 'GST Registration'];
      } else if (type.includes('clinic') || type.includes('health') || type.includes('pharmacy')) {
        licenses = ['Shop and Establishment', 'Clinical Establishment Registration', 'Bio-Medical Waste Authorization', 'Trade License'];
      } else {
        licenses = ['Shop and Establishment', 'Udyam/MSME', 'Trade License', 'GST Registration'];
      }
      setDynamicLicenses(licenses);
    };
    
    // Generate Mock Competitors based on the idea and locality
    const generateCompetitors = () => {
      const shopNames = ['Prime', 'Local', 'City', 'Star', 'Royal', 'New Era'];
      const suffixes = ideaData.businessIdea.split(' ').pop(); // Just take the last word as a suffix
      const comps = [];
      const numComps = Math.floor(Math.random() * 4) + 2; // Generate 2-5 competitors
      
      for (let i = 0; i < numComps; i++) {
        comps.push({
          name: `${shopNames[Math.floor(Math.random() * shopNames.length)]} ${suffixes}`,
          distance: (Math.random() * 2.5 + 0.1).toFixed(1) + ' km away', // 0.1 - 2.6 km
          rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 - 5.0 rating
          reviews: Math.floor(Math.random() * 500) + 10,
        });
      }
      setCompetitors(comps.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance)));
    };

    fetchLicenses();
    generateCompetitors();

    return () => clearInterval(interval);
  }, [ideaData.businessIdea, ideaData.locality]);

  const content = {
    en: {
      back: '← Back to New Analysis',
      resultsFor: 'Results for',
      inLocality: 'in',
      scoreTitle: 'Success Probability Score',
      scoreDesc: score > 80 ? 'Highly Viable. Strong local demand and low competition.' : 'Moderately Viable. Requires targeted marketing.',
      capitalTitle: 'Estimated Capital Required',
      capitalValue: '₹' + (Math.floor(Math.random() * 5) + 2) + ',00,000 - ₹' + (Math.floor(Math.random() * 5) + 8) + ',00,000',
      revenueTitle: 'Projected Monthly Revenue',
      revenueValue: '₹' + (Math.floor(Math.random() * 5) + 4) + '0,000',
      legalTitle: 'Required Licenses & Legal Documentation',
      legalReqBtn: 'View Required Licenses',
      hideLicensesBtn: 'Hide Requirements',
      licenses: dynamicLicenses,
      altTitle: 'Alternative High-Demand Opportunities',
      altDesc: 'Based on this locality\'s data, these similar ideas have lower competition:',
      alts: ['Specialty Health Cafe', 'Cloud Kitchen Delivery', 'Eco-friendly Packaging Store'],
      
      detailedAnalysis: 'Deep Market Analysis',
      dailyFootfall: 'Est. Daily Customers',
      nearbyCompetitorsTitle: 'Nearby Competitors',
      marketDemand: 'Current Market Demand',
      highDemandShops: 'High Demand Shops Nearby:',
      demandCategories: ['Pharmacies (92% demand)', 'Grocery/Mart (88% demand)', 'Fast Food (75% demand)'],
      competitorAnalysisTitle: 'Competitor Landscape in ' + ideaData.locality,
      ratingText: '★',
      reviewsText: 'reviews'
    },
    hi: {
      back: '← नए विश्लेषण पर वापस जाएं',
      resultsFor: 'के लिए परिणाम',
      inLocality: 'इलाके में',
      scoreTitle: 'सफलता की संभावना का स्कोर',
      scoreDesc: score > 80 ? 'अत्यधिक व्यवहार्य। मजबूत स्थानीय मांग और कम प्रतिस्पर्धा।' : 'मध्यम व्यवहार्य। लक्षित विपणन की आवश्यकता है।',
      capitalTitle: 'अनुमानित आवश्यक पूंजी',
      capitalValue: '₹' + (Math.floor(Math.random() * 5) + 2) + ',00,000 - ₹' + (Math.floor(Math.random() * 5) + 8) + ',00,000',
      revenueTitle: 'अनुमानित मासिक राजस्व',
      revenueValue: '₹' + (Math.floor(Math.random() * 5) + 4) + '0,000',
      legalTitle: 'आवश्यक लाइसेंस और कानूनी दस्तावेज़',
      legalReqBtn: 'आवश्यक लाइसेंस देखें',
      hideLicensesBtn: 'आवश्यकताएँ छिपाएँ',
      licenses: dynamicLicenses,
      altTitle: 'वैकल्पिक उच्च-मांग वाले अवसर',
      altDesc: 'इस इलाके के डेटा के आधार पर, इन समान विचारों में कम प्रतिस्पर्धा है:',
      alts: ['स्पेशियलिटी हेल्थ कैफे', 'क्लाउड किचन डिलीवरी', 'इको-फ्रेंडली पैकेजिंग स्टोर'],

      detailedAnalysis: 'गहन बाज़ार विश्लेषण',
      dailyFootfall: 'अनुमानित दैनिक ग्राहक',
      nearbyCompetitorsTitle: 'आसपास के प्रतिस्पर्धी',
      marketDemand: 'वर्तमान बाज़ार मांग',
      highDemandShops: 'आसपास उच्च मांग वाली दुकानें:',
      demandCategories: ['फार्मेसी (92% मांग)', 'किराना/मार्ट (88% मांग)', 'फास्ट फूड (75% मांग)'],
      competitorAnalysisTitle: ideaData.locality + ' में प्रतिस्पर्धी परिदृश्य',
      ratingText: '★',
      reviewsText: 'समीक्षाएं'
    }
  };

  const t = content[language];

  // Helper function for circular progress
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="dashboard animate-fade-in" style={{ padding: '2rem 0' }}>
      <button onClick={onBack} className="btn btn-secondary animate-slide-up" style={{ marginBottom: '2rem', padding: '0.5rem 1rem' }}>
        {t.back}
      </button>

      <div className="animate-slide-up delay-100" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2rem' }}>{t.resultsFor} <span className="text-gradient">"{ideaData.businessIdea}"</span></h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}>{t.inLocality} {ideaData.locality}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', marginBottom: '2rem' }}>
        {/* Main Score Card */}
        <div className="glass-panel animate-scale-in delay-200" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h3 style={{ marginBottom: '2rem' }}>{t.scoreTitle}</h3>
          
          <div style={{ position: 'relative', width: '160px', height: '160px', marginBottom: '1.5rem' }}>
            <svg style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
              <circle cx="80" cy="80" r={radius} fill="none" stroke="var(--border-color)" strokeWidth="12" />
              <circle 
                cx="80" cy="80" r={radius} fill="none" 
                stroke={score > 80 ? 'var(--success)' : score > 50 ? 'var(--warning)' : 'var(--danger)'} 
                strokeWidth="12" 
                strokeDasharray={circumference} 
                strokeDashoffset={strokeDashoffset} 
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
              />
            </svg>
            <div style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'var(--font-heading)' }}>{score}%</span>
            </div>
          </div>
          
          <p className="animate-fade-in delay-500" style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '400px' }}>{t.scoreDesc}</p>
        </div>

        {/* Detailed Analysis Section (NEW) */}
        <div className="glass-panel animate-scale-in delay-250" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
            {t.detailedAnalysis}
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
            {/* Metric 1 */}
            <div style={{ background: 'var(--surface-color)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--info)' }}>~{metrics.customers}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{t.dailyFootfall}</div>
            </div>
            {/* Metric 2 */}
            <div style={{ background: 'var(--surface-color)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--danger)' }}>{metrics.competitors}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{t.nearbyCompetitorsTitle}</div>
            </div>
            {/* Metric 3 */}
            <div style={{ background: 'var(--surface-color)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--primary-color)' }}>{metrics.demand}%</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{t.marketDemand}</div>
            </div>
          </div>

          <p style={{ fontWeight: '600', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>{t.highDemandShops}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {t.demandCategories.map((cat, idx) => (
              <span key={idx} style={{ background: 'var(--primary-light)', color: 'var(--primary-hover)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', fontWeight: '500', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Specific Competitors List */}
      <div className="glass-panel animate-slide-up delay-300" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {t.competitorAnalysisTitle}
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {competitors.map((comp, idx) => (
            <div key={idx} style={{ background: 'var(--surface-color)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.5rem', transition: 'transform 0.2s', cursor: 'default' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '1.1rem' }}>{comp.name}</span>
                <span style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '0.2rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem', fontWeight: '600' }}>
                  {comp.distance}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--warning)', fontSize: '1rem' }}>{t.ratingText}</span> 
                <span style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{comp.rating}</span> 
                <span>({comp.reviews} {t.reviewsText})</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Financials row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        <div className="glass-panel animate-slide-up delay-300" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'var(--primary-light)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>{t.capitalTitle}</h3>
          </div>
          <p style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '1rem' }}>{t.capitalValue}</p>
          <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '1rem 0' }} />
          <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{t.revenueTitle}</h4>
          <p style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--success)' }}>{t.revenueValue}</p>
        </div>

        {/* License Trigger Card instead of showing all licenses immediately */}
        <div className="glass-panel animate-slide-up delay-400" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'var(--accent-light)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>{t.legalTitle}</h3>
          </div>
          
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            {language === 'en' ? 'Learn exactly what legal documents you will need to open this business.' : 'जानें कि इस व्यवसाय को खोलने के लिए आपको किन कानूनी दस्तावेजों की आवश्यकता होगी।'}
          </p>

          <button className="btn btn-outline" onClick={() => setShowLicenses(!showLicenses)} style={{ marginTop: 'auto', width: '100%' }}>
            {showLicenses ? t.hideLicensesBtn : t.legalReqBtn}
          </button>
        </div>
      </div>

      {/* Conditionally rendered License Section (Requested by user separately) */}
      {showLicenses && (
        <div className="glass-panel animate-scale-in" style={{ padding: '2rem', marginBottom: '2rem', border: '2px solid var(--accent-color)' }}>
           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
             <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="var(--accent-color)" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
               {t.legalTitle}
             </h3>
             <button onClick={() => setShowLicenses(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
               ✕
             </button>
           </div>
           
           <ul style={{ listStyle: 'none', padding: '0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {t.licenses.map((license, idx) => (
              <li key={idx} className="animate-slide-up" style={{ animationDelay: `${idx * 100}ms`, display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '1rem', background: 'var(--surface-color)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ background: 'var(--success)', color: 'white', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{license}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Alternatives */}
      <div className="glass-panel animate-slide-up delay-500" style={{ padding: '2rem' }}>
        <h3 style={{ marginBottom: '0.5rem' }}>{t.altTitle}</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>{t.altDesc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          {t.alts.map((alt, idx) => (
            <div key={idx} style={{ background: 'var(--surface-hover)', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)', fontWeight: '500', color: 'var(--primary-color)' }}>
              {alt}
            </div>
          ))}
        </div>
      </div>
      
      {/* Floating Legal Chatbot */}
      <LegalChatbot />
    </div>
  );
};

export default Dashboard;
