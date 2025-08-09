// components/ChatWindow/InputBox.jsx
import { useState } from "react";
import './InputBox.css';

export default function InputBox({ onSendMessage }) {
  const [message, setMessage] = useState("");

  const sendMessage = () => {
    if (!message.trim()) return;
    onSendMessage(message);
    setMessage("");
  };

  return (
    <div className="input-container">
      <input
        type="text"
        className="cyber-input"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button
        className="cyber-btn"
        onClick={sendMessage}
      >
        Send
      </button>
    </div>
  );
}
