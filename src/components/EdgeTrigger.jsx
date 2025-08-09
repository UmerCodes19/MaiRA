
import './EdgeTrigger.css';
export default function EdgeTrigger({ side, isVisible, onClick, text }) {
  return (
    <div 
      className={`edge-trigger ${side} ${isVisible ? 'visible' : ''}`}
      onClick={onClick}
    >
      <div className="rotated-text">
        {text.split('').map((char, i) => (
          <span key={i} style={{ transform: `rotate(${side === 'left' ? -90 : 90}deg)` }}>
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}