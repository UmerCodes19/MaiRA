import './ChatBubble.css';

export default function ChatBubble({ sender, text }) {
  const isUser = sender === "user";
  const isThinking = sender === "maira" && !text; // No text yet → show dots

  return (
    <div className={`chat-message ${isUser ? 'user-message' : 'maira-message'}`}>
      <div className="message-sender">{isUser ? 'You' : 'Maira'}</div>
      <div className={`message-bubble ${isUser ? 'user-bubble' : 'maira-bubble'}`}>
        {isThinking ? <span className="typing-dots"><span></span><span></span><span></span></span> : text}
      </div>
    </div>
  );
}
