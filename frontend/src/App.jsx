import React, { useState } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { text: input, sender: 'user' }];
    setMessages(newMessages);
    setInput('');

    // Placeholder for API call
    // const response = await axios.post('http://localhost:5000/api/chat', { message: input });
    // setMessages([...newMessages, { text: response.data.reply, sender: 'bot' }]);
  };

  return (
    <div className="App">
      <h1>AI Personal Organizer</h1>
      <div className="chat-container">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
        placeholder="Scrivi un messaggio..."
      />
      <button onClick={sendMessage}>Invia</button>
    </div>
  );
}

export default App;