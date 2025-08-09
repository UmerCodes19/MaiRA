import { useState, useRef, useEffect } from 'react';
import ChatBubble from './ChatBubble';
import InputBox from './InputBox';
import { sendMessageToAI, generateAIReply } from '../../utils/aiClient';
import { speakWithLipSync } from "../../utils/tts.js";
import { triggerLipSync } from "../../utils/lipsync.js";
import MairaLive2D from '../../utils/MairaLive2D';
import './ChatContainer.css';

export default function ChatContainer() {
  const [messages, setMessages] = useState([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Generate dynamic greeting when component mounts
    if (!isInitialized) {
      const generateGreeting = async () => {
        const greeting = await generateAIReply('greeting');
        setMessages([{ sender: 'maira', text: greeting }]);
        setIsInitialized(true);
        
        // Speak the greeting
        speakWithLipSync(
          greeting,
          () => {},
          () => {
            if (window.mairaModel) {
              window.mairaModel.internalModel.coreModel.setParameterValueById("ParamMouthOpenY", 0.3);
            }
          },
          () => {
            if (window.mairaModel) {
              window.mairaModel.internalModel.coreModel.setParameterValueById("ParamMouthOpenY", 0);
            }
          }
        );
      };
      generateGreeting();
    }
  }, [isInitialized]);

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    // User's message
    setMessages(prev => [...prev, { sender: "user", text: message }]);

    try {
      const aiResponse = await sendMessageToAI(message);

      // Create empty Maira bubble
      let progressiveText = "";
      setMessages(prev => [...prev, { sender: "maira", text: "" }]);

      // Speak & progressively reveal
      speakWithLipSync(
        aiResponse,
        (word) => {
          progressiveText += word + " ";
          setMessages(prev => {
            const updated = [...prev];
            updated[updated.length - 1] = { 
              sender: "maira", 
              text: progressiveText.trim() 
            };
            return updated;
          });
        },
        () => {
          // On start
          if (window.mairaModel) {
            window.mairaModel.internalModel.coreModel.setParameterValueById("ParamMouthOpenY", 0.3);
          }
        },
        () => {
          // On end
          if (window.mairaModel) {
            window.mairaModel.internalModel.coreModel.setParameterValueById("ParamMouthOpenY", 0);
          }
        }
      );

    } catch (error) {
      console.error(error);
      const errorResponse = await generateAIReply('error');
      setMessages(prev => [...prev, { 
        sender: "maira", 
        text: errorResponse
      }]);
    }
  };

  return (
    <div className="chat-container">
      {/* Live2D Model */}
      <MairaLive2D />
      
      {/* Chat content */}
      <div className="chat-window">
        <div className="messages-container">
          {messages.map((msg, index) => (
            <ChatBubble key={index} sender={msg.sender} text={msg.text} />
          ))}
          <div ref={messagesEndRef} />
        </div>
        <InputBox onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
}