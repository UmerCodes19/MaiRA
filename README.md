<div align="center">
  <h1>MaiRA</h1>

  **My Artificial Intelligence Resource for All — an interactive Live2D AI companion with neural text-to-speech, Web Audio lip-sync, and a 3D Vanta backdrop.**

  ![React](https://img.shields.io/badge/React-19-DB2777?style=for-the-badge&logo=react&logoColor=white)
  ![Live2D](https://img.shields.io/badge/Live2D-PixiJS-6D28D9?style=for-the-badge)
  ![Three.js](https://img.shields.io/badge/Three.js-Vanta-4F46E5?style=for-the-badge&logo=threedotjs&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-SPA-1E1B4B?style=for-the-badge&logo=vite&logoColor=white)

  <p>
    <a href="#interactive-capabilities">Capabilities</a> &bull;
    <a href="#avatar--audio-pipeline">Pipeline</a> &bull;
    <a href="#running-the-app">Run Locally</a> &bull;
    <a href="https://maira-sigma.vercel.app">Live Demo</a>
  </p>
</div>

---

## Interactive Capabilities

<div align="center">
  <img src="docs/assets/maira-preview.png" alt="MaiRA Preview" width="800" />
</div>

- **Live2D Character Stage:** Renders Cubism models on canvas using `pixi.js` (`v6.5.10`), `pixi-live2d-display`, and `src/live2d/`, with 8 models bundled in `public/models/` (`Haru`, `Hiyori`, `HoshinoAi`, `Mao`, `Mark`, `Natori`, `Rice`, `Wanko`).
- **Neural Voice & Lip-Sync:** Speaks replies through Puter.js neural TTS (`puter.ai.txt2speech` in `src/utils/tts.js`), analyzes audio frequencies with the Web Audio API (`AnalyserNode`), and animates `ParamMouthOpenY` (`src/utils/lipsync.js`).
- **Persona-Guided Chat:** Sends conversation history to OpenRouter (`meta-llama/llama-3.1-8b-instruct` in `src/utils/aiClient.js`).
- **3D Backdrop & Edge Trays:** Pairs a Vanta.js / Three.js animated background (`AnimatedBackground.jsx`) with edge-hover triggers (`EdgeTrigger.jsx`) for slide-out `SettingsTray` and `ToolsTray` panels.

---

## Avatar & Audio Pipeline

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

- **UI & State:** React 19, Vite, React Router, Tailwind CSS v4, Framer Motion, Zustand
- **Graphics & Motion:** PixiJS (`v6.5.10`), `pixi-live2d-display`, Live2D Cubism Framework, Three.js, Vanta
- **AI & Audio:** OpenRouter API, Puter.js (`puter.ai.txt2speech`), Web Audio API

---

## Running the App

**Prerequisites:** [Node.js](https://nodejs.org/) (v18+) and an [OpenRouter](https://openrouter.ai/) API key.

```bash
git clone https://github.com/UmerCodes19/MaiRA.git
cd MaiRA
npm install
```

Create a `.env` file in the project root:

```env
VITE_OPENROUTER_API_KEY=your_openrouter_api_key
```

```bash
npm run dev       # Start local dev server
npm run build     # Production build
npm run preview   # Preview production bundle
npm run lint      # Run ESLint
```
