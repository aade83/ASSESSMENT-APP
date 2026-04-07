import React, { useState, useRef, useEffect } from 'react';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi there! 👋 I am your Hub Assistant. How can I help you today?' }
  ]);
  
  const messagesEndRef = useRef(null);

  // Auto-scroll to the bottom when a new message appears
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => { scrollToBottom(); }, [messages, isOpen]);

  // The "Brain" of our Smart Bot
  const generateBotResponse = (userInput) => {
    const text = userInput.toLowerCase();
    
    if (text.includes('hello') || text.includes('hi')) return "Hello! How are you feeling today?";
    if (text.includes('stress')) return "If you're feeling stressed, I recommend taking the 'Stress Scale' assessment from the home page. It only takes a minute!";
    if (text.includes('password') || text.includes('profile')) return "You can change your password by clicking 'Profile' in the top right corner.";
    if (text.includes('delete') || text.includes('admin')) return "You can delete your past test results in the 'Dashboard' tab.";
    if (text.includes('pmdd')) return "PMDD stands for Premenstrual Dysphoric Disorder. We have a dedicated screening tool for it on the home page.";
    if (text.includes('help')) return "I can help you navigate the app! Try asking me about 'stress', 'passwords', or 'deleting records'.";
    
    return "I'm a simple assistant right now, but I'm here to support you! Try taking one of our assessments if you want to check in with yourself.";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // 1. Add User Message
    const newMessages = [...messages, { sender: 'user', text: inputValue }];
    setMessages(newMessages);
    setInputValue('');

    // 2. Simulate Bot "Thinking" Delay
    setTimeout(() => {
      const botReply = generateBotResponse(inputValue);
      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
    }, 1000); // 1 second delay makes it feel real
  };

  return (
    <>
      {/* --- THE FLOATING CHAT BUTTON --- */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed', bottom: '30px', right: '30px', width: '60px', height: '60px',
          borderRadius: '30px', background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
          color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '28px', cursor: 'pointer', boxShadow: '0 10px 25px rgba(168, 85, 247, 0.4)',
          zIndex: 10000, transition: 'transform 0.3s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isOpen ? '✕' : '💬'}
      </div>

      {/* --- THE CHAT WINDOW --- */}
      {isOpen && (
        <div style={{
          position: 'fixed', bottom: '100px', right: '30px', width: '350px', height: '500px',
          background: 'rgba(255, 255, 255, 0.85)', backdropFilter: 'blur(20px)',
          borderRadius: '24px', border: '1px solid rgba(255,255,255,0.9)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column',
          zIndex: 9999, overflow: 'hidden', animation: 'slideUp 0.3s ease-out'
        }}>
          
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', padding: '20px',
            color: 'white', fontWeight: '700', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '10px'
          }}>
            <div style={{ width: '10px', height: '10px', background: '#4ade80', borderRadius: '50%', boxShadow: '0 0 10px #4ade80' }}></div>
            Hub Support
          </div>

          {/* Messages Area */}
          <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {messages.map((msg, index) => (
              <div key={index} style={{
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                background: msg.sender === 'user' ? '#6366f1' : '#f1f5f9',
                color: msg.sender === 'user' ? 'white' : '#334155',
                padding: '12px 16px', borderRadius: '16px', maxWidth: '80%',
                fontSize: '14px', lineHeight: '1.5',
                borderBottomRightRadius: msg.sender === 'user' ? '4px' : '16px',
                borderBottomLeftRadius: msg.sender === 'bot' ? '4px' : '16px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.03)'
              }}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} style={{
            padding: '15px', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '10px', background: 'white'
          }}>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              style={{
                flex: 1, padding: '12px', border: '1px solid #e2e8f0', borderRadius: '12px',
                outline: 'none', background: '#f8fafc', fontSize: '14px'
              }}
            />
            <button type="submit" style={{
              background: '#6366f1', color: 'white', border: 'none', borderRadius: '12px',
              padding: '0 20px', fontWeight: '700', cursor: 'pointer', margin: 0, boxShadow: 'none'
            }}>
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default Chatbot;