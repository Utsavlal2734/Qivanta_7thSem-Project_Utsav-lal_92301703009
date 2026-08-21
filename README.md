<div align="center">
  <img src="public/qivanta_logo.png" alt="Qivanta Logo" width="150"/>
  <h1>QIVANTA</h1>
  <p><strong>Real-Time Sign Language Translation System Using Computer Vision and Edge AI</strong></p>

  [![React](https://img.shields.io/badge/React-18.x-blue?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
  [![MediaPipe](https://img.shields.io/badge/MediaPipe-Hands-00A98F?style=for-the-badge)](https://mediapipe.dev/)
  [![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-ML-FF6F00?style=for-the-badge&logo=tensorflow)](https://js.tensorflow.org/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
</div>

<br />

## 🌟 Overview
**Qivanta** is a 100% client-side, privacy-preserving gesture-to-text converter designed to bridge the communication gap between the deaf/hard-of-hearing community and non-signing individuals. 

Unlike traditional cloud-based AI solutions that suffer from high latency and privacy risks, Qivanta runs entirely within the web browser using WebAssembly (WASM) and WebGL hardware acceleration. It captures hand gestures via a standard webcam, extracts 21 3D landmarks, normalizes them for scale and distance, and translates them into text and speech at **60 FPS** with **under 45ms latency**.

---

## 🚀 Key Features
- ⚡ **Zero-Latency Edge AI:** Completely serverless inference. All computer vision and machine learning processes run locally on the client device.
- 🔒 **Absolute Privacy:** Video frames and coordinate data never leave the user's browser (GDPR & HIPAA compliant).
- ✋ **31-Gesture ISL Vocabulary:** Recognizes greetings, responses, numbers, emotions, and daily essentials.
- 📐 **Scale & Distance Invariance:** Employs mathematical wrist-centering and palm scale factor normalization to work consistently across different hand sizes and camera distances (0.5m to 2.5m).
- ⏱️ **Temporal Stabilization:** Custom 8-Frame Temporal Hold Algorithm prevents screen flicker and jitter during gesture transitions.
- 🗣️ **AI Smart Sentence & TTS:** Converts discrete gesture tokens into conversational sentences and vocalizes them using the W3C Web Speech API.
- 💻 **Cyberpunk HUD UI:** Immersive, high-performance interface with a telemetry scanline, 3D coordinate inspector tables, and a practice studio.

---

## 🛠️ Technology Stack
* **Frontend Engine:** React 18, Vite 5.4
* **Computer Vision:** Google MediaPipe Hands (WASM)
* **Machine Learning:** Custom Multi-Layer Perceptron (MLP) Classifier on TensorFlow.js
* **Speech Synthesis:** Web Speech API (`window.speechSynthesis`)
* **Styling:** CSS3 Glassmorphic Cyber Obsidian Design System, Lucide React Icons

---

## 🧠 System Architecture Pipeline

1. **Webcam Stream:** HTML5 WebRTC `getUserMedia()` video feed (640x480 @ 60 FPS).
2. **MediaPipe Hands:** Single Shot Detector (SSD) for palm bounding boxes followed by 21 3D landmark extraction.
3. **Coordinate Normalization:** Wrist-Centering Origin Shift + Palm Scale Factor Normalization ($S_{palm}$).
4. **Hybrid Vector-MLP Classifier:** 63 input nodes → 128 (ReLU) → 64 (ReLU) → 31 (Softmax).
5. **Temporal Hold Stabilization:** Rolling 20-frame queue verifying 8 consecutive unanimous frames.
6. **Sentence Builder & TTS:** Concatenation and real-time audio synthesis.

---

## ⚙️ Installation & Local Setup

To run Qivanta locally on your machine, you need **Node.js (v18+)** installed.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Utsavlal2734/Qivanta_7thSem-Project_Utsav-lal_92301703009.git
   cd Qivanta_7thSem-Project_Utsav-lal_92301703009
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open the application:**
   Navigate to `http://localhost:3000` in your browser. (Make sure to grant webcam permissions when prompted).

---

## 📂 Project Structure

```text
├── public/                 # Static assets, models, and infographics
├── src/                    # Source code
│   ├── components/         # React UI Components (Home, TranslateView, Dictionary, etc.)
│   ├── services/           # ML classifier and Speech API logic
│   ├── App.jsx             # Main router and layout
│   ├── index.css           # Global CSS tokens and animations
│   └── main.jsx            # Entry point
├── Reports/                # Academic documentation
├── .gitignore
├── package.json            # Dependencies and scripts
└── vite.config.js          # Vite configuration
```

---

## 🎓 Academic Credentials

This project was developed as part of **Major Project – I (01CE0716)** during the 7th Semester of the B.Tech Computer Engineering program.

* **Developer:** Utsav Lal (Enrollment No. 21010301001)
* **Academic Supervisor:** Prof. Sweta Khatana
* **Department Head:** Prof. (Dr.) Krunal Vaghela
* **Institution:** Department of Computer Engineering, Marwadi University, Rajkot, Gujarat, India.
* **Alignment:** United Nations Sustainable Development Goals (SDG 4, 9, 10).

---

<div align="center">
  <p><i>"Empowered Expressions Made Visible"</i></p>
</div>
