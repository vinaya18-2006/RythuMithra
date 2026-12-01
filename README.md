# RythuMitra AI

**Your Personal Voice-First Farm Companion**

RythuMitra AI is a voice-first agricultural web application designed for Indian farmers who prefer speaking in their own language (**Telugu**, **English**, or **Hindi**) rather than navigating complex menus. Built as an extension for the **Scaler × Wispr Flow India Runs on Voice** hackathon, it pairs browser-native speech recognition and spoken voice responses with a curated, offline-independent local agricultural knowledge base.

---

## Core Highlights

- **Multilingual Voice-First Workflow**: Supports **Telugu (`te-IN`)**, **English (`en-IN`)**, and **Hindi (`hi-IN`)** with browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) and spoken responses via `SpeechSynthesis`.
- **Natural Multi-Turn Follow-Up**: Extracts the farmer's crop, reported symptom, and duration across native scripts (తెలుగు, हिन्दी) and Romanized speech (e.g., *"Naa tomato chetla aakulu pasupu rangulo maarutunnayi."* → identifies **Tomato** + **Yellowing leaves** → asks *"ఈ సమస్య ఎప్పటి నుంచి ఉంది?"* / *"Ee samasya eppati nunchi undi?"*).
- **Zero API Key Required**: Starts immediately and runs the complete end-to-end agricultural guidance workflow using the curated local knowledge base in `server/knowledgeBase.ts` and `server/advisorEngine.ts`. Optional server-side Gemini fallback (`server/geminiOptional.ts`) is automatically inactive unless a valid `GEMINI_API_KEY` is provided.
- **Responsible Agricultural Safety**:
  - Clearly distinguishes preliminary field guidance from verified laboratory or agronomist diagnosis.
  - Intentionally avoids prescribing unsafe pesticide or chemical dosages.
  - Guides farmers to local **Rythu Bharosa Kendra (RBK)**, **Krishi Vigyan Kendra (KVK)**, **Agriculture Extension Officers (AEO)**, and the toll-free **Kisan Call Centre (`1800-180-1551`)**.
- **Honest Voice & Microphone Error Handling**: Requests microphone permission cleanly, handles denied permissions, unsupported browsers, empty/unclear speech, and network issues transparently without ever faking recognition success, and always provides a full text-input alternative.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Browser Web Speech API & SpeechSynthesis API
- **Backend**: Node.js + Express (`server.ts`), Local Agricultural Knowledge Base (`server/knowledgeBase.ts`, `server/advisorEngine.ts`), optional `@google/genai` server-side enhancement (`server/geminiOptional.ts`)
- **Containerization**: Docker (`Dockerfile`) & Docker Compose (`docker-compose.yml`) exposing port `3000` on `0.0.0.0`

---

## Quick Start with Docker (Recommended)

No API keys or `.env` file are required.

```bash
docker compose up --build
```

Then open [http://localhost:3000](http://localhost:3000) in Chrome or Edge (recommended for full Web Speech API support).

---

## Local Development Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **(Optional) Configure environment variables**

   The app runs with zero environment variables. If you want to customize port or optionally enable Gemini fallback for out-of-catalog questions:

   ```bash
   cp .env.example .env
   ```

3. **Run in development mode**

   ```bash
   npm run dev
   ```

4. **Build and run in production mode**

   ```bash
   npm run build
   npm start
   ```

Open [http://localhost:3000](http://localhost:3000).

---

## 3-Minute Live Demo Walkthrough

1. **Select Language (`తెలుగు Telugu`)**: On the main Voice Desk, confirm Telugu is selected and **Read responses aloud** is enabled.
2. **Speak or Use Flagship Example**:
   - Tap the microphone button (allow microphone permission) and say:
     *"Naa tomato chetla aakulu pasupu rangulo maarutunnayi."* (or in Telugu: *"నా టమాటా చెట్ల ఆకులు పసుపు రంగులోకి మారుతున్నాయి."*)
   - Or click the first card in **Example Questions** / type in the text alternative box.
3. **Observe Recognition & Follow-Up**:
   - RythuMitra AI displays the recognized speech, updates **Active Field Notes** with **Crop: టమాటా** and **Symptom: ఆకులు పసుపు రంగులోకి మారడం**, and asks aloud:
     *"ఈ సమస్య ఎప్పటి నుంచి ఉంది?"* (*Ee samasya eppati nunchi undi?*)
4. **Respond with Duration**:
   - Speak *"మూడు రోజులుగా"* (*"moodu rojulu"*), type `"3 days"`, or tap the quick reply **"2–3 రోజులుగా"**.
5. **Review Preliminary Guidance Cards & Spoken Reply**:
   - RythuMitra AI reads aloud cautious preliminary steps and renders structured guidance cards: **Possible Causes**, **Safe Immediate Checks & Care**, **What to Observe**, **When to Consult an Expert** (`1800-180-1551`), and the chemical safety disclaimer.
6. **Switch Language (`English` or `हिन्दी`)**: Ask a second question about Paddy, Cotton, or Chilli to demonstrate seamless multilingual switching.

---

## Project Structure

```text
.
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── index.html
├── metadata.json
├── package.json
├── server.ts                    # Express server bound to 0.0.0.0:3000
├── server/
│   ├── knowledgeBase.ts         # Curated multilingual crop & symptom KB
│   ├── advisorEngine.ts         # Multi-turn extraction & safe guidance engine
│   └── geminiOptional.ts        # Strictly optional server-side Gemini fallback
└── src/
    ├── App.tsx                  # Main voice-first agricultural dashboard
    ├── index.css                # Typography tokens & acoustic animations
    ├── main.tsx                 # React entry point
    ├── assets/images/           # Generated botanical crop & farmland assets
    ├── types/advisor.ts         # Shared TypeScript interfaces
    ├── utils/
    │   ├── i18n.ts              # Telugu, English, and Hindi UI copy & examples
    │   └── speechEngine.ts      # Web Speech API & SpeechSynthesis wrapper
    └── components/
        ├── VoiceConsole.tsx     # Language selector, mic button, error states & text box
        ├── FieldContextPanel.tsx# Live identified crop/symptom/duration hero panel
        ├── ConversationFeed.tsx # Farmer & assistant dialogue with audio playback
        ├── GuidanceCards.tsx    # Structured preliminary guidance & safety cards
        ├── ExampleQuestions.tsx # Filterable multilingual demo questions
        └── CropGuideGrid.tsx    # Botanical illustrated crop guide
```
