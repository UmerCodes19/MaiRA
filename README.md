<div align="center">
  <h1>✨ MaiRA — Interactive Live2D AI Companion</h1>

  **My Artificial Intelligence Resource for All — a browser-based AI companion featuring real-time Live2D character rendering, neural TTS with audio-driven lip-sync, and OpenRouter chat.**

  ![React](https://img.shields.io/badge/React-19-DB2777?style=for-the-badge&logo=react&logoColor=white)
  ![Live2D](https://img.shields.io/badge/Live2D-PixiJS-6D28D9?style=for-the-badge)
  ![Three.js](https://img.shields.io/badge/Three.js-Vanta-4F46E5?style=for-the-badge&logo=threedotjs&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-SPA-1E1B4B?style=for-the-badge&logo=vite&logoColor=white)

  <p>
    <a href="#-what-is-maira">Overview</a> &bull;
    <a href="#-core-pillars--features">Features</a> &bull;
    <a href="#%EF%B8%8F-architecture--tech-stack">Architecture</a> &bull;
    <a href="#-getting-started">Getting Started</a> &bull;
    <a href="https://maira-sigma.vercel.app">Live Demo</a>
  </p>
</div>

---

## 📖 What is MaiRA?

**MaiRA** (*My Artificial Intelligence Resource for All*) brings together an interactive Live2D avatar, a 3D Vanta.js backdrop, neural text-to-speech, and conversational AI in a focused, full-screen React web experience.

---

## ✨ Core Pillars & Features

### 1. Live2D Character Rendering
- **PixiJS + Cubism Framework:** Renders animated Live2D models on canvas via `pixi.js` (`v6.5.10`), `pixi-live2d-display`, and `src/live2d/`.
- **8 Bundled Models:** Includes `Haru`, `Hiyori`, `HoshinoAi`, `Mao`, `Mark`, `Natori`, `Rice`, and `Wanko` ready in `public/models/`.

### 2. Neural TTS & Real-Time Lip-Sync
- **Speech Synthesis:** Uses Puter.js neural TTS (`puter.ai.txt2speech` in `src/utils/tts.js`) with automatic user-interaction fallback for browser autoplay policies.
- **Audio-Driven Mouth Movement:** Analyzes playback frequencies with the Web Audio API (`AnalyserNode`) and drives the Live2D model's `ParamMouthOpenY` parameter (`src/utils/lipsync.js`).

### 3. Conversational AI
- **OpenRouter Integration:** `src/utils/aiClient.js` sends persona-guided prompts and conversation history to OpenRouter (`meta-llama/llama-3.1-8b-instruct`).

### 4. Atmospheric UI & Edge Trays
- **3D Backdrop:** Vanta.js / Three.js animated background (`AnimatedBackground.jsx`) with Framer Motion transitions.
- **Edge-Triggered Trays:** Hovering the left or right screen edges (`EdgeTrigger.jsx`) reveals slide-out `SettingsTray` and `ToolsTray` panels.

---

## 🏗️ Architecture & Tech Stack

```mermaid
flowchart LR
    subgraph UI["React 19 UI (src/)"]
        App["App & ChatContainer"]
        Trays["EdgeTrigger & SlideTray (Settings / Tools)"]
        BG["AnimatedBackground (Three.js / Vanta)"]
    end

    subgraph Media["Avatar & Audio"]
        L2D["MairaLive2D / Live2DLoader (PixiJS)"]
        TTS["tts.js (Puter.js + Web Audio AnalyserNode)"]
        Lip["lipsync.js (ParamMouthOpenY)"]
        Models["public/models/ (8 Live2D Models)"]
    end

    OR["OpenRouter API"]

    App -->|"Prompt + History"| OR
    OR -->|"Reply"| App
    App -->|"Speak"| TTS
    TTS -->|"Audio Volume"| Lip
    Lip --> L2D
    Models --> L2D
    App --- Trays
    App --- BG
```

### Tech Stack
- **Frontend:** React 19, Vite, React Router, Tailwind CSS v4, Framer Motion, Zustand
- **2D / 3D Graphics:** PixiJS (`v6.5.10`), `pixi-live2d-display`, Live2D Cubism Framework, Three.js, Vanta
- **AI & Speech:** OpenRouter API (`meta-llama/llama-3.1-8b-instruct`), Puter.js (`puter.ai.txt2speech`), Web Audio API

### Project Structure
```text
MaiRA/
├── public/models/              # Bundled Live2D character models
├── src/
│   ├── components/
│   │   ├── ChatWindow/         # ChatContainer, ChatBubble, InputBox
│   │   ├── SlideTray/          # SlideTray, SettingsTray, ToolsTray
│   │   ├── AnimatedBackground.jsx
│   │   └── EdgeTrigger.jsx
│   ├── live2d/                 # Live2DLoader and Cubism Core / Framework
│   ├── pages/                  # Landing and Chat pages
│   ├── utils/                  # aiClient.js, tts.js, lipsync.js, MairaLive2D.jsx
│   └── App.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- An [OpenRouter](https://openrouter.ai/) API key

### Installation & Local Development
1. **Clone the repository:**
   ```bash
   git clone https://github.com/UmerCodes19/MaiRA.git
   cd MaiRA
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure environment:**
   Create a `.env` file in the project root:
   ```env
   VITE_OPENROUTER_API_KEY=your_openrouter_api_key
   ```
4. **Run the development server:**
   ```bash
   npm run dev
   ```

### Build & Lint
```bash
npm run build     # Production build
npm run preview   # Preview production bundle
npm run lint      # Run ESLint
```
