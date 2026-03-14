import { useState, createContext, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import OpportunitiesView from './components/OpportunitiesView';
import LicensesView from './components/LicensesView';
import './App.css';

export const AppContext = createContext();

function App() {
  const [language, setLanguage] = useState('en');
  const [currentView, setCurrentView] = useState('home'); // home, evaluate, opportunities, licenses
  const [ideaData, setIdeaData] = useState(null);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  };

  const handleAnalyze = (data) => {
    setIdeaData(data);
    setCurrentView('dashboard');
  };

  const navigateTo = (view) => {
    setCurrentView(view);
    // Reset idea data if going back home explicitely, except when returning to just 'evaluate' input
    if (view === 'home' || view === 'evaluate') {
      setIdeaData(null);
    }
  };

  return (
    <AppContext.Provider value={{ language, setLanguage }}>
      <div className="app-container">
        <header style={{ background: 'transparent', borderBottom: 'none', paddingTop: '1.5rem' }}>
          <div className="container nav-content">
            <div className="logo cursor-pointer" onClick={() => navigateTo('home')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <div style={{ background: 'var(--primary-color)', color: 'white', padding: '0.4rem', borderRadius: '0.5rem', display: 'flex' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
              </div>
              <span style={{ fontWeight: '800', fontSize: '1.25rem', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                BizPredict
              </span>
            </div>

            <nav className="desktop-nav">
              <a href="#" className={`nav-link ${currentView === 'home' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); navigateTo('home'); }}>Home</a>
              <a href="#" className={`nav-link ${['evaluate', 'dashboard'].includes(currentView) ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); navigateTo('evaluate'); }}>Evaluate</a>
              <a href="#" className={`nav-link ${currentView === 'opportunities' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); navigateTo('opportunities'); }}>Opportunities</a>
              <a href="#" className={`nav-link ${currentView === 'licenses' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); navigateTo('licenses'); }}>Licenses</a>
            </nav>

            <div className="flex gap-4 items-center">
              <button
                className="btn btn-outline animate-fade-in"
                onClick={toggleLanguage}
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', display: 'flex', gap: '0.5rem', alignItems: 'center', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /><path d="M2 12h20" /></svg>
                {language === 'en' ? 'English' : 'हिन्दी'}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
              </button>
            </div>
          </div>
        </header>

        <main className="main-content container animate-fade-in">
          {currentView === 'home' && <LandingPage onAnalyze={handleAnalyze} navTo={navigateTo} />}
          {currentView === 'evaluate' && <LandingPage onAnalyze={handleAnalyze} navTo={navigateTo} startEvaluate={true} />}
          {currentView === 'dashboard' && ideaData && <Dashboard ideaData={ideaData} onBack={() => navigateTo('home')} navTo={navigateTo} />}
          {currentView === 'opportunities' && <OpportunitiesView navTo={navigateTo} />}
          {currentView === 'licenses' && <LicensesView navTo={navigateTo} />}
        </main>

        <footer>
          <div className="container">
            <p>&copy; {new Date().getFullYear()} BizPredict. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </AppContext.Provider>
  );
}

export default App;
