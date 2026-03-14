import React, { useState, useContext, useRef, useEffect } from 'react';
import { AppContext } from '../App';

const LegalChatbot = () => {
  const { language } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const t = {
    en: {
      title: 'Legal & License Assistant',
      welcome: 'Hi! Need help with your shop act, GST, or local trade licenses? Ask me anything!',
      placeholder: 'Type your question...',
      send: 'Send',
      botReplies: [
        "To get a Trade License, you typically need address proof, ID proof, and a NOC from the property owner.",
        "GST registration is mandatory if your turnover exceeds the threshold or if you do inter-state sales.",
        "The Shop and Establishment Act registration must usually be done within 30 days of starting your business.",
        "For a food business, you'll also need an FSSAI license. Would you like to know the process for that?",
        "I recommend consulting a local chartered accountant for the exact documents required in your specific ward."
      ]
    },
    hi: {
      title: 'कानूनी और लाइसेंस सहायक',
      welcome: 'नमस्ते! क्या आपको अपने दुकान अधिनियम, जीएसटी या स्थानीय व्यापार लाइसेंस के बारे में मदद चाहिए? मुझसे कुछ भी पूछें!',
      placeholder: 'अपना प्रश्न लिखें...',
      send: 'भेजें',
      botReplies: [
        "व्यापार लाइसेंस प्राप्त करने के लिए, आपको आमतौर पर पते का प्रमाण, आईडी प्रमाण और संपत्ति के मालिक से एनओसी की आवश्यकता होती है।",
        "यदि आपका टर्नओवर सीमा से अधिक है या आप अंतर-राज्यीय बिक्री करते हैं तो जीएसटी पंजीकरण अनिवार्य है।",
        "दुकान और स्थापना अधिनियम पंजीकरण आमतौर पर आपका व्यवसाय शुरू करने के 30 दिनों के भीतर किया जाना चाहिए।",
        "खाद्य व्यवसाय के लिए, आपको FSSAI लाइसेंस की भी आवश्यकता होगी। क्या आप इसकी प्रक्रिया जानना चाहेंगे?",
        "मैं अनुशंसा करता हूं कि आप अपने विशिष्ट वार्ड में आवश्यक सटीक दस्तावेजों के लिए स्थानीय चार्टर्ड अकाउंटेंट से परामर्श लें।"
      ]
    }
  };

  const content = t[language];

  // Initialize welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ sender: 'bot', text: content.welcome }]);
    }
  }, [language, content.welcome, messages.length]);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const randomReply = content.botReplies[Math.floor(Math.random() * content.botReplies.length)];
      setMessages(prev => [...prev, { sender: 'bot', text: randomReply }]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000 }}>
      {/* Chat Window */}
      {isOpen && (
        <div className="glass-panel animate-fade-in" style={{ 
          width: '350px', 
          height: '450px', 
          marginBottom: '1rem', 
          display: 'flex', 
          flexDirection: 'column',
          boxShadow: 'var(--shadow-lg)',
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{ 
            padding: '1rem', 
            background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
            color: 'white',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <h3 style={{ fontSize: '1rem', margin: 0 }}>{content.title}</h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '0.25rem' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          {/* Messages Area */}
          <div style={{ 
            flex: 1, 
            padding: '1rem', 
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            background: 'var(--surface-color)'
          }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
                background: msg.sender === 'user' ? 'var(--primary-color)' : 'var(--bg-color)',
                color: msg.sender === 'user' ? 'white' : 'var(--text-primary)',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                borderBottomRightRadius: msg.sender === 'user' ? '0' : 'var(--radius-md)',
                borderBottomLeftRadius: msg.sender === 'bot' ? '0' : 'var(--radius-md)',
                border: msg.sender === 'bot' ? '1px solid var(--border-color)' : 'none',
                fontSize: '0.9rem'
              }}>
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div style={{
                alignSelf: 'flex-start',
                background: 'var(--bg-color)',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                borderBottomLeftRadius: '0',
                border: '1px solid var(--border-color)',
                display: 'flex',
                gap: '4px'
              }}>
                <span className="typing-dot" style={{ animationDelay: '0s' }}>.</span>
                <span className="typing-dot" style={{ animationDelay: '0.2s' }}>.</span>
                <span className="typing-dot" style={{ animationDelay: '0.4s' }}>.</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} style={{ 
            padding: '1rem', 
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            gap: '0.5rem',
            background: 'var(--surface-color)'
          }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={content.placeholder}
              className="input-field"
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.9rem' }}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }} disabled={!input.trim()}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating Button */}
      {!isOpen && (
        <button 
          className="btn btn-primary animate-fade-in"
          onClick={() => setIsOpen(true)}
          style={{ 
            width: '60px', 
            height: '60px', 
            borderRadius: '50%', 
            padding: 0,
            boxShadow: 'var(--shadow-lg)'
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        </button>
      )}

      <style>{`
        .typing-dot {
          display: inline-block;
          animation: jump 1.5s infinite;
          color: var(--text-muted);
          font-weight: bold;
        }
        @keyframes jump {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-5px); }
          60% { transform: translateY(-3px); }
        }
      `}</style>
    </div>
  );
};

export default LegalChatbot;
