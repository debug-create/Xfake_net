# XFakeNet Frontend - Project Context

This document serves as a comprehensive reference for the XFakeNet frontend project architecture, features, and implementations developed for the academic demo presentation.

## 1. Project Overview & Tech Stack
**Project:** XFakeNet (Multimodal Fake News Detection)  
**Objective:** A production-grade, visually stunning demonstration frontend for the projector presentation.  
**Stack:** 
- React + Vite
- Vanilla CSS (`index.css`) without utility frameworks (no Tailwind).
- `lucide-react` for iconography.
- No TypeScript (Plain JSX).

## 2. Directory Structure
```text
frontend/
├── src/
│   ├── components/
│   │   ├── AblationChart.jsx      # Animated horizontal bar chart comparing models
│   │   ├── DatasetExplorer.jsx    # Filterable grid of 40 validated dataset samples
│   │   ├── DetectionDemo.jsx      # The core playground for prediction workflows
│   │   ├── GradCamPanel.jsx       # Visual heatmap overlay for images
│   │   ├── HeroSection.jsx        # Landing section with stats and floating CSS orbs
│   │   ├── PipelineDiagram.jsx    # Animated data-flow chart connecting models
│   │   ├── TokenAttention.jsx     # Word-level sentiment highlighting
│   │   └── XAIShowcase.jsx        # Explainable AI reference examples
│   ├── data/
│   │   └── sample_data.json       # Parsed subset of multimodal_validate.tsv
│   ├── utils/
│   │   ├── mockPredict.js         # Main logic for inference simulation
│   │   └── tokenWeights.js        # Logic assigning high/low token weights
│   ├── App.jsx                    # Core layout, nav bar, intersection observers & routing
│   ├── main.jsx                   # React DOM Entry
│   └── index.css                  # Global styles, variables, variables and animations
├── extract_data.py                # Python script used to seed sample_data.json from TSVs
└── package.json                   # Project dependencies (lucide-react)
```

## 3. Data Flow & Mocks
Since the backend `/predict` endpoint was unavailable, we built a highly robust mock inference mechanism:
- **`mockPredict.js`:** Uses explicit `HIGH_FAKE` / `HIGH_REAL` string arrays (`['kills', 'bribes', 'leaked']`, etc.) to intercept user text and automatically flag "FAKE" if triggers exist. Calculates random confidences around 75%.
- **`tokenWeights.js`:** Matches the inference logic and assigns specific visual opacities to individual words in the headline so that known red-flag words get deep red highlights, and credible words get green highlights. 
- **API Flexibility:** `fetchPrediction` prioritizes reading the environment variable `VITE_API_URL`. If the python backend is live, it automatically halts the mock and sends a `POST` request.

## 4. Visual Identity & "Glassmorphism"
The visual identity revolves around high-contrast analytical design:
- **Tokens (`index.css`):** Cyan (`#45E5CE`), Purple (`#9D4EDD`), Red (`#FF4B6E`), Green (`#32D583`).
- **Glassmorphism:** Elements rely heavily on `.glass-card`. It uses linear gradients `rgba(255,255,255,0.06)`, high blur `backdrop-filter: blur(20px) saturate(1.4)`, inner top shadows `inset 0 1px 0`, and deep drop shadows to establish high-fidelity depth layers against the background.
- **Background Depth:** Used a multi-layered viewport-fixed base built exclusively out of radial-gradients and dots to make the components "float".

## 5. Extensive Feature Upgrades (Demo Polishing)
We systematically fixed and elevated components to make them "Demo Day" ready:
1. **Dynamic Loading States:** Added a 5-step sequential loader (`Tokenising... → Running DistilBERT...`) spaced artificially over 1.8s. 
2. **One-Click Quick Loads:** Pre-loaded hardcoded FAKE and REAL headlines that immediately trigger the entire analysis pipeline without user interaction.
3. **Threshold Confidence Split:** Split the confidence bar visually into red/green halves to demonstrate exactly where the model "flipped" decisions.
4. **Grad-CAM Attention Mapping:** Mapped simulated heat overlays onto input images with `mix-blend-mode: screen` using localized radial gradients.
5. **Generative Terminal Output:** Programmed a standard typewriter-effect readout summarizing the mock findings dynamically.
6. **Intersection Animations:** Mapped `IntersectionObserver` across the global `App.jsx` space to sequentially pop in elements as the user scrolls.

## 6. Accessibility Fixes (Light Mode)
Recognizing projector latency and glassmorphism readout issues in bright rooms, a toggleable **Light Mode** was shipped into the top nav bar. This utilizes CSS `[data-theme='light']` variants to flip the deep blues into bright slates while maintaining the exact same glassmorphism hierarchy, ensuring optimal legibility during the demonstration.
