import { useState } from "react";
import AnimatedBackground from "./components/AnimatedBackground";
import SideTray from "./components/SlideTray/SlideTray";
import EdgeTrigger from "./components/EdgeTrigger";
import ChatContainer from "./components/ChatWindow/ChatContainer";
import "./App.css";

export default function App() {
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [hoveringEdge, setHoveringEdge] = useState(null);

  return (
    <div
      className="app-container"
      onMouseMove={(e) => {
        const edgeThreshold = 50;
        const xPos = e.clientX;
        const windowWidth = window.innerWidth;

        if (xPos < edgeThreshold) {
          setHoveringEdge("left");
        } else if (xPos > windowWidth - edgeThreshold) {
          setHoveringEdge("right");
        } else {
          setHoveringEdge(null);
        }
      }}
      onMouseLeave={() => setHoveringEdge(null)}
    >
      <AnimatedBackground />

      {/* Edge Triggers */}
      <EdgeTrigger
        side="left"
        isVisible={hoveringEdge === "left"}
        onClick={() => setIsSettingsOpen(true)}
        text="SETTINGS"
      />
      <EdgeTrigger
        side="right"
        isVisible={hoveringEdge === "right"}
        onClick={() => setIsToolsOpen(true)}
        text="TOOLS"
      />

      {/* Side Trays */}
      <SideTray
        side="left"
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
      <SideTray
        side="right"
        isOpen={isToolsOpen}
        onClose={() => setIsToolsOpen(false)}
      />

      {/* Centered Chat */}
     <div className="chat-wrapper">

    <ChatContainer />
  
</div>

    </div>
  );
}
