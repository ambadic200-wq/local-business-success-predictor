import React, { useState } from 'react';

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      onLogin();
    }, 1200);
  };

  const handleFreeTrial = () => {
    setIsLoading(true);
    // Simulate trail setup
    setTimeout(() => {
      onLogin();
    }, 1200);
  };

  const statesList = [
    { state: 'Maharashtra', locality: 'Bandra, Mumbai' },
    { state: 'Delhi', locality: 'Connaught Place' },
    { state: 'Karnataka', locality: 'Indiranagar, Bengaluru' },
    { state: 'Telangana', locality: 'Hi-Tech City, Hyderabad' },
    { state: 'Tamil Nadu', locality: 'T Nagar, Chennai' },
    { state: 'Gujarat', locality: 'SG Highway, Ahmedabad' },
    { state: 'West Bengal', locality: 'Park Street, Kolkata' },
    { state: 'Rajasthan', locality: 'Malviya Nagar, Jaipur' },
  ];

  // Double the list for seamless marquee scrolling
  const marqueeList = [...statesList, ...statesList];

  return (
    <div className="login-container" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* Deep Space / Celestial Animated Background Elements */}
      <div style={{ position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', background: 'var(--primary-color)', borderRadius: '50%', filter: 'blur(100px)', opacity: '0.15', zIndex: 0 }} className="animate-pulse-sun"></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '15%', width: '400px', height: '400px', background: 'var(--secondary-color)', borderRadius: '50%', filter: 'blur(120px)', opacity: '0.1', zIndex: 0 }}></div>
      
      <div className="login-content" style={{
        display: 'flex',
        flexDirection: 'row',
        width: '100%',
        maxWidth: '1200px',
        gap: '4rem',
        zIndex: 1,
        alignItems: 'center',
        flexWrap: 'wrap-reverse'
      }}>
        
        {/* Left Side: Map and Locations */}
        <div className="map-section animate-slide-up delay-200" style={{
          flex: '1',
          minWidth: '300px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative'
        }}>
          {/* Mock India Map SVG (simplified silhouette) */}
          <div className="map-wrapper animate-float" style={{
            position: 'relative',
            width: '100%',
            maxWidth: '400px',
            aspectRatio: '1',
            borderRadius: '50%',
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            boxShadow: 'var(--shadow-glow)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            marginBottom: '2rem'
          }}>
            {/* Inner "Sun" glow */}
            <div style={{ position: 'absolute', inset: '10%', background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))', borderRadius: '50%', opacity: '0.1', filter: 'blur(20px)' }}></div>
            
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ width: '60%', height: '60%', opacity: 0.8 }}>
              {/* Simplified map representation icon (Globe/Pin) */}
              <circle cx="12" cy="12" r="10" stroke="var(--border-color)"></circle>
              <line x1="2" y1="12" x2="22" y2="12" stroke="var(--border-color)"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="var(--border-color)"></path>
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill="var(--primary-light)"></path>
              <circle cx="12" cy="10" r="3" fill="var(--primary-color)"></circle>
            </svg>

            {/* Orbiting element mimicking celestial bodies */}
            <div className="animate-orbit" style={{
               position: 'absolute',
               width: '12px',
               height: '12px',
               background: 'var(--secondary-color)',
               borderRadius: '50%',
               boxShadow: '0 0 10px var(--secondary-color)'
            }}></div>
          </div>

          {/* Marquee Ticker for States */}
          <div style={{
            width: '100%',
            height: '120px',
            overflow: 'hidden',
            position: 'relative',
            maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent 100%)'
          }}>
            <div className="animate-marquee" style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              width: '100%'
            }}>
              {marqueeList.map((item, index) => (
                <div key={index} style={{
                  background: 'var(--surface-color)',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.locality}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--primary-color)' }}>{item.state}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="auth-section animate-slide-up" style={{
          flex: '1',
          minWidth: '320px',
          display: 'flex',
          justifyContent: 'center'
        }}>
          <div className="glass-panel" style={{
            padding: '3rem 2.5rem',
            width: '100%',
            maxWidth: '450px',
            boxShadow: 'var(--shadow-lg), 0 0 40px rgba(0,0,0,0.5)',
            border: '1px solid rgba(245, 158, 11, 0.2)'
          }}>
            
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', justifyContent: 'center' }}>
              <div style={{ background: 'var(--primary-color)', color: 'var(--text-inverse)', padding: '0.5rem', borderRadius: '0.5rem', display: 'flex', boxShadow: '0 0 15px rgba(245, 158, 11, 0.5)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
              </div>
              <h1 style={{ fontSize: '2rem', margin: 0, background: 'linear-gradient(to right, var(--text-primary), var(--primary-color))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                BizPredict
              </h1>
            </div>

            <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '1.5rem' }}>Welcome Back</h2>
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem' }}>Sign in to continue your journey</p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Username</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  required
                  style={{ background: 'rgba(15, 23, 42, 0.6)' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Password</label>
                <input 
                  type="password" 
                  className="input-field" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  style={{ background: 'rgba(15, 23, 42, 0.6)' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-0.5rem' }}>
                <a href="#" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Forgot password?</a>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={isLoading}>
                {isLoading ? 'Processing...' : 'Login to Dashboard'}
              </button>
            </form>

            <div style={{ margin: '2rem 0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ height: '1px', background: 'var(--border-color)', flex: 1 }}></div>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>OR</span>
              <div style={{ height: '1px', background: 'var(--border-color)', flex: 1 }}></div>
            </div>

            <button 
              type="button" 
              className="btn btn-outline" 
              onClick={handleFreeTrial} 
              style={{ width: '100%', borderColor: 'var(--secondary-color)', color: 'var(--secondary-color)' }}
              disabled={isLoading}
            >
              Start Free Trial
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
