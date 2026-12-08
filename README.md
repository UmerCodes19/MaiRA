# MaiRA

**My Artificial Intelligence Resource for All** — an interactive browser-based AI companion with real-time Live2D character rendering, neural text-to-speech with audio-driven lip-sync, and OpenRouter LLM chat.

React 19 &middot; Vite &middot; Live2D &middot; PixiJS &middot; Three.js &middot; [Live Demo](https://maira-sigma.vercel.app)

---

## Overview

MaiRA pairs an animated Live2D avatar and 3D Vanta.js backdrop with a centered conversational interface and edge-triggered slide-out trays for settings and tools. Responses are generated via OpenRouter, spoken with Puter.js neural TTS, and synchronized to the Live2D model's mouth parameters in real time.

---

## Key Features

- **Live2D Character Rendering**: Renders Live2D Cubism models using `pixi.js` and `pixi-live2d-display`, with 8 bundled character models in `public/models/` (`Haru`, `Hiyori`, `HoshinoAi`, `Mao`, `Mark`, `Natori`, `Rice`, `Wanko`).
- **Neural TTS & Lip-Sync**: Synthesizes speech via `puter.ai.txt2speech`, analyzes playback volume with the Web Audio API (`AnalyserNode`), and drives Live2D mouth movement (`ParamMouthOpenY`).
- **Conversational AI**: Sends persona-guided prompts and conversation history to OpenRouter (`meta-llama/llama-3.1-8b-instruct` in `src/utils/aiClient.js`).
- **Atmospheric UI**: Features a Vanta.js / Three.js animated background (`AnimatedBackground.jsx`), Framer Motion transitions, and edge-hover triggers (`EdgeTrigger.jsx`) that reveal `SettingsTray` and `ToolsTray`.

---

## Architecture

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

### Project Structure

```text
MaiRA/
├── public/
│   └── models/                 # Bundled Live2D character models (Haru, Hiyori, HoshinoAi, etc.)
├── src/
│   ├── components/
│   │   ├── ChatWindow/         # ChatContainer, ChatBubble, InputBox
│   │   ├── SlideTray/          # SlideTray, SettingsTray, ToolsTray
│   │   ├── AnimatedBackground.jsx
│   │   └── EdgeTrigger.jsx
│   ├── live2d/                 # Live2DLoader and Cubism Core / Framework
│   ├── pages/                  # Landing and Chat pages
│   ├── utils/
│   │   ├── aiClient.js         # OpenRouter chat client and persona memory
│   │   ├── tts.js              # Puter.js neural TTS and Web Audio analysis
│   │   ├── lipsync.js          # Live2D mouth parameter animation
│   │   └── MairaLive2D.jsx     # Live2D canvas wrapper
│   └── App.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, React Router, Tailwind CSS v4, Framer Motion, Zustand |
| **2D / 3D Graphics** | PixiJS (`v6.5.10`), `pixi-live2d-display`, Live2D Cubism Framework, Three.js, Vanta |
| **AI & Speech** | OpenRouter API (`meta-llama/llama-3.1-8b-instruct`), Puter.js (`puter.ai.txt2speech`), Web Audio API |

---

## Getting Started

### Prerequisites

- **Node.js** (v18+)
- An **OpenRouter API key**

### Installation & Local Development

```bash
git clone https://github.com/UmerCodes19/MaiRA.git
cd MaiRA
npm install
```

Configure `VITE_OPENROUTER_API_KEY` in a `.env` file at the project root:

```env
VITE_OPENROUTER_API_KEY=your_openrouter_api_key
```

Start the development server:

```bash
npm run dev
```

### Build & Lint

```bash
npm run build     # Production build
npm run preview   # Preview production bundle
npm run lint      # Run ESLint
```
