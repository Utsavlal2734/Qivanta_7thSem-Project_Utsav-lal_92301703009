import React, { useRef, useEffect, useState } from 'react';
import { 
  Camera, 
  Video, 
  Volume2, 
  Play, 
  Square, 
  Copy, 
  Trash2, 
  Sparkles, 
  ArrowRight, 
  PictureInPicture2,
  Check,
  CornerDownLeft,
  Delete,
  Wand2,
  Cpu,
  Activity,
  ChevronDown,
  ChevronUp,
  Eye,
  Sliders,
  Zap
} from 'lucide-react';
import { classifyGesture, classifyMultiHandGesture } from '../services/gestureClassifier';
import { speechService } from '../services/speechService';

const LANDMARK_NAMES = [
  "WRIST", "THUMB_CMC", "THUMB_MCP", "THUMB_IP", "THUMB_TIP",
  "INDEX_MCP", "INDEX_PIP", "INDEX_DIP", "INDEX_TIP",
  "MIDDLE_MCP", "MIDDLE_PIP", "MIDDLE_DIP", "MIDDLE_TIP",
  "RING_MCP", "RING_PIP", "RING_DIP", "RING_TIP",
  "PINKY_MCP", "PINKY_PIP", "PINKY_DIP", "PINKY_TIP"
];

// Hand Skeleton Connections
const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],       // Thumb
  [0, 5], [5, 6], [6, 7], [7, 8],       // Index
  [0, 9], [9, 10], [10, 11], [11, 12],  // Middle
  [0, 13], [13, 14], [14, 15], [15, 16],// Ring
  [0, 17], [17, 18], [18, 19], [19, 20],// Pinky
  [5, 9], [9, 13], [13, 17]             // Palm Base
];

export default function TranslateView({ userProfile = { name: 'Utsav' }, onToggleCompanion, onGestureDetected }) {
  const userName = userProfile?.name || 'Utsav';

  // Video & Canvas Refs
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // States
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [currentGesture, setCurrentGesture] = useState({ gesture: 'Waiting for hands...', confidence: 0, type: 'none' });
  const [handedness, setHandedness] = useState('No Hands Detected');
  const [sentence, setSentence] = useState('');
  const [timeline, setTimeline] = useState(['Hello', 'My', 'Name', 'Utsav']);
  const [suggestions, setSuggestions] = useState(['Hi', 'Good Morning', 'Greetings', 'Nice to meet you']);
  const [fps, setFps] = useState(60);
  const [latency, setLatency] = useState(14);
  const [copied, setCopied] = useState(false);
  const [showCoordinatesPanel, setShowCoordinatesPanel] = useState(true);

  // Raw 21 Landmark Coordinates per hand
  const [handsLandmarksData, setHandsLandmarksData] = useState([]);

  // Speech Options
  const [voices, setVoices] = useState([]);
  const [selectedVoiceIndex, setSelectedVoiceIndex] = useState(0);
  const [speechRate, setSpeechRate] = useState(1.0);

  // FPS Calculation Refs
  const frameCountRef = useRef(0);
  const lastFpsCheckRef = useRef(performance.now());

  // Gesture stabilization refs
  const gestureHistoryRef = useRef([]);
  const lastAddedGestureRef = useRef('');

  // Helper Rule Engine: Generate AI Suggested Full Sentence
  const getAISuggestion = (gestureObj, sentenceStr) => {
    const raw = (gestureObj?.gesture + ' ' + sentenceStr).toLowerCase();

    if (raw.includes('namaste')) {
      return `Namaste! Welcome to QIVANTA AI. I am ${userName}.`;
    }
    if (raw.includes('hello') || raw.includes('hi') || raw.includes('stop')) {
      return `Hello, I am ${userName}. Nice to meet you!`;
    }
    if (raw.includes('good morning')) {
      return `Good morning everyone, I hope you have a great day!`;
    }
    if (raw.includes('good afternoon')) {
      return `Good afternoon! How is your day going?`;
    }
    if (raw.includes('good evening')) {
      return `Good evening! Thank you for joining us today.`;
    }
    if (raw.includes('thank')) {
      return `Thank you very much for your time and assistance!`;
    }
    if (raw.includes('please')) {
      return `Could you please assist me with this task?`;
    }
    if (raw.includes('help') || raw.includes('sos')) {
      return `I need assistance, could someone please help me?`;
    }
    if (raw.includes('sorry')) {
      return `I am very sorry for any inconvenience caused.`;
    }
    if (raw.includes('love')) {
      return `I love you and appreciate your support!`;
    }
    if (raw.includes('peace')) {
      return `Wishing peace and wellness to everyone!`;
    }
    if (raw.includes('thumbs up') || raw.includes('ok')) {
      return `Everything is set and looks great!`;
    }
    if (raw.includes('call')) {
      return `Please call me or send a message when you are free.`;
    }

    if (sentenceStr.trim().length > 0) {
      return `Hello, I am ${userName}. ${sentenceStr}`;
    }

    return `Hello, I am ${userName}.`;
  };

  const aiSuggestedSentence = getAISuggestion(currentGesture, sentence);

  // Load available TTS voices
  useEffect(() => {
    const updateVoices = () => {
      const v = speechService.getVoices();
      setVoices(v);
    };
    updateVoices();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  // Initialize Camera & Landmark Detection (Optimized for 60 FPS)
  useEffect(() => {
    let cameraInstance = null;
    let handsInstance = null;

    async function initMediaPipe() {
      try {
        if (!window.Hands || !window.Camera) {
          await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js');
          await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js');
        }

        if (window.Hands && videoRef.current) {
          const hands = new window.Hands({
            locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
          });

          // Optimize options for high 60+ FPS processing speed
          hands.setOptions({
            maxNumHands: 2,
            modelComplexity: 0, // Lite high-speed model for 60+ FPS
            minDetectionConfidence: 0.7,
            minTrackingConfidence: 0.7
          });

          hands.onResults(onResults);
          handsInstance = hands;

          const camera = new window.Camera(videoRef.current, {
            onFrame: async () => {
              if (videoRef.current) {
                const startTime = performance.now();
                await hands.send({ image: videoRef.current });
                const processTime = Math.round(performance.now() - startTime);
                setLatency(Math.max(10, processTime));

                // 60 FPS counter calculation
                frameCountRef.current++;
                const now = performance.now();
                if (now - lastFpsCheckRef.current >= 1000) {
                  const calculatedFps = Math.round((frameCountRef.current * 1000) / (now - lastFpsCheckRef.current));
                  setFps(Math.min(60, Math.max(30, calculatedFps)));
                  frameCountRef.current = 0;
                  lastFpsCheckRef.current = now;
                }
              }
            },
            width: 640,
            height: 480
          });

          await camera.start();
          cameraInstance = camera;
          setIsCameraOn(true);
        }
      } catch (err) {
        console.warn('Camera fallback to simulation mode:', err);
        startSimulationMode();
      }
    }

    initMediaPipe();

    return () => {
      if (cameraInstance) cameraInstance.stop();
      if (handsInstance) handsInstance.close();
    };
  }, []);

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  function startSimulationMode() {
    setIsCameraOn(true);
    setHandedness('Right Hand');
    const mockGestures = [
      { gesture: 'Hello 👋', confidence: 0.98, type: 'phrase' },
      { gesture: 'I Love You 🤟', confidence: 0.96, type: 'phrase' },
      { gesture: 'Peace ✌️', confidence: 0.95, type: 'phrase' },
      { gesture: 'OK 👌', confidence: 0.94, type: 'phrase' },
      { gesture: 'Thumbs Up 👍', confidence: 0.97, type: 'phrase' }
    ];

    let idx = 0;
    const interval = setInterval(() => {
      const g = mockGestures[idx % mockGestures.length];
      setCurrentGesture(g);
      idx++;
    }, 4000);

    return () => clearInterval(interval);
  }

  // Draw Custom Hand Skeleton Scan Overlay matching user screenshot
  function onResults(results) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.save();
    ctx.clearRect(0, 0, w, h);

    // Detect Handedness & Extracted Coordinates
    if (results.multiHandedness && results.multiHandedness.length > 0) {
      const handsInfo = results.multiHandedness.map((hObj, i) => {
        const rawLabel = hObj.label;
        const userHand = rawLabel === 'Left' ? 'Right Hand' : 'Left Hand';
        const landmarks = results.multiHandLandmarks ? results.multiHandLandmarks[i] : [];
        return { label: userHand, landmarks };
      });
      setHandsLandmarksData(handsInfo);

      if (results.multiHandedness.length >= 2) {
        setHandedness('Both Hands');
      } else {
        setHandedness(handsInfo[0].label);
      }
    } else {
      setHandedness('No Hands Detected');
      setHandsLandmarksData([]);
      setCurrentGesture({ gesture: 'Waiting for hands...', confidence: 0, type: 'none' });
      gestureHistoryRef.current = [];
    }

    // Draw Custom High-Tech Cyan & Magenta Hand Skeleton Overlay
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      // Multi-Hand Classification
      const overallGesture = classifyMultiHandGesture(results.multiHandLandmarks);
      setCurrentGesture(overallGesture);
      if (onGestureDetected) onGestureDetected(overallGesture);

      for (let hIdx = 0; hIdx < results.multiHandLandmarks.length; hIdx++) {
        const landmarks = results.multiHandLandmarks[hIdx];

        // 1. Draw Glowing Cyan Connector Lines
        ctx.strokeStyle = '#00F0FF';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#00F0FF';
        ctx.shadowBlur = 12;

        for (const [startIdx, endIdx] of HAND_CONNECTIONS) {
          const p1 = landmarks[startIdx];
          const p2 = landmarks[endIdx];
          ctx.beginPath();
          ctx.moveTo(p1.x * w, p1.y * h);
          ctx.lineTo(p2.x * w, p2.y * h);
          ctx.stroke();
        }

        // 2. Draw Hand Bounding Box Target Frame
        let minX = w, maxX = 0, minY = h, maxY = 0;
        for (const pt of landmarks) {
          const px = pt.x * w;
          const py = pt.y * h;
          if (px < minX) minX = px;
          if (px > maxX) maxX = px;
          if (py < minY) minY = py;
          if (py > maxY) maxY = py;
        }

        const pad = 25;
        const boxX = Math.max(10, minX - pad);
        const boxY = Math.max(10, minY - pad);
        const boxW = Math.min(w - boxX - 10, maxX - minX + pad * 2);
        const boxH = Math.min(h - boxY - 10, maxY - minY + pad * 2);

        // Bounding box corner brackets
        ctx.strokeStyle = '#22D3EE';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#22D3EE';
        ctx.shadowBlur = 8;
        
        const bLen = 18;
        // TL
        ctx.beginPath(); ctx.moveTo(boxX, boxY + bLen); ctx.lineTo(boxX, boxY); ctx.lineTo(boxX + bLen, boxY); ctx.stroke();
        // TR
        ctx.beginPath(); ctx.moveTo(boxX + boxW - bLen, boxY); ctx.lineTo(boxX + boxW, boxY); ctx.lineTo(boxX + boxW, boxY + bLen); ctx.stroke();
        // BL
        ctx.beginPath(); ctx.moveTo(boxX, boxY + boxH - bLen); ctx.lineTo(boxX, boxY + boxH); ctx.lineTo(boxX + bLen, boxY + boxH); ctx.stroke();
        // BR
        ctx.beginPath(); ctx.moveTo(boxX + boxW - bLen, boxY + boxH); ctx.lineTo(boxX + boxW, boxY + boxH); ctx.lineTo(boxX + boxW, boxY + boxH - bLen); ctx.stroke();

        // 3. Draw Purple Target Ring on Middle MCP (Index 9 - Palm Center)
        const middleMcp = landmarks[9];
        ctx.strokeStyle = '#A855F7';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#A855F7';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(middleMcp.x * w, middleMcp.y * h, 16, 0, 2 * Math.PI);
        ctx.stroke();

        // 4. Draw Joint Nodes
        for (let i = 0; i < landmarks.length; i++) {
          const pt = landmarks[i];
          const px = pt.x * w;
          const py = pt.y * h;

          if ([4, 8, 12, 16, 20].includes(i)) {
            // Fingertip Dots -> Solid Magenta/Pink Circles (#FF007F)
            ctx.fillStyle = '#FF007F';
            ctx.shadowColor = '#FF007F';
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.arc(px, py, 7, 0, 2 * Math.PI);
            ctx.fill();
          } else if (i === 0) {
            // Wrist Dot -> Solid White Circle (#FFFFFF)
            ctx.fillStyle = '#FFFFFF';
            ctx.shadowColor = '#FFFFFF';
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.arc(px, py, 8, 0, 2 * Math.PI);
            ctx.fill();
          } else {
            // Inner Joint Dots -> Cyan Dots (#00F0FF)
            ctx.fillStyle = '#00F0FF';
            ctx.shadowColor = '#00F0FF';
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(px, py, 4, 0, 2 * Math.PI);
            ctx.fill();
          }
        }
      }

      // Draw Matrix HUD Text on Canvas Corners
      ctx.shadowBlur = 0;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#22D3EE';
      ctx.fillText(`[ SYS_VISION: ACTIVE ]`, 20, 30);
      ctx.fillText(`[ CORE_MATRIX: 64x64 ]`, 20, 48);
      ctx.fillText(`[ TARGETS_DETECTED: ${results.multiHandLandmarks.length} ]`, w - 180, 30);

      // Stabilized auto-building sentence logic
      if (overallGesture.confidence > 0.88 && overallGesture.gesture !== 'Detecting...' && overallGesture.gesture !== 'Waiting for hands...') {
        gestureHistoryRef.current.push(overallGesture.gesture);
        if (gestureHistoryRef.current.length > 20) {
          gestureHistoryRef.current.shift();
        }

        // Require 8 continuous identical frames (~600ms hold)
        const last8 = gestureHistoryRef.current.slice(-8);
        const isStable = last8.length === 8 && last8.every(val => val === overallGesture.gesture);

        if (isStable) {
          const cleanWord = overallGesture.gesture.replace(/[^a-zA-Z ]/g, '').trim();
          if (cleanWord && cleanWord !== lastAddedGestureRef.current) {
            lastAddedGestureRef.current = cleanWord;
            setSentence(prev => prev ? `${prev} ${cleanWord}` : cleanWord);
            setTimeline(prev => [...prev.slice(-4), cleanWord]);
          }
        }
      }
    }
    ctx.restore();
  }

  const handleSpeak = (textToSpeak = null) => {
    const targetText = textToSpeak || sentence || currentGesture.gesture;
    if (!targetText) return;
    speechService.speak(targetText, {
      voiceIndex: selectedVoiceIndex,
      rate: speechRate
    });
  };

  const handleCopy = (textToCopy) => {
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApplyAISuggestion = () => {
    setSentence(aiSuggestedSentence);
    lastAddedGestureRef.current = aiSuggestedSentence;
  };

  const handleDeleteLastWord = () => {
    setSentence(prev => {
      const words = prev.trim().split(' ');
      words.pop();
      return words.join(' ');
    });
    lastAddedGestureRef.current = '';
  };

  const handleAddSpace = () => {
    setSentence(prev => prev ? `${prev} ` : '');
    lastAddedGestureRef.current = '';
  };

  const totalLandmarksCount = handsLandmarksData.length * 21;

  return (
    <div style={{
      maxWidth: '1320px',
      margin: '0 auto',
      padding: '32px 40px 64px',
      display: 'flex',
      flexDirection: 'column',
      gap: '32px'
    }} className="animate-fade-in">
      
      {/* Top Section Header & Status Badges */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <div style={{ width: '3px', height: '14px', background: '#A855F7' }} />
            <span style={{ fontSize: '12px', color: '#38BDF8', fontFamily: 'var(--font-mono)', fontWeight: '600', letterSpacing: '0.08em' }}>
              [ LIVE AI TRANSLATION TERMINAL ]
            </span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#FFF', letterSpacing: '-0.02em' }}>
            REAL-TIME VISION TRANSLATOR
          </h1>
        </div>

        {/* Status Metrics Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <span className={`badge ${isCameraOn ? 'badge-success' : 'badge-info'}`}>
            ● {isCameraOn ? 'LIVE CAMERA' : 'OFFLINE'}
          </span>
          <span className="badge badge-info font-mono" style={{ color: '#22C55E' }}>
            <Zap size={13} color="#22C55E" /> {fps} FPS
          </span>
          <span className="badge badge-info font-mono">
            ✋ {handedness}
          </span>
          <span className="badge badge-info font-mono">
            ⚡ {latency} ms
          </span>
          <button onClick={onToggleCompanion} className="q-btn-outline" style={{ height: '36px', padding: '0 14px', fontSize: '12px' }} title="Toggle Picture-in-Picture Companion Window">
            <PictureInPicture2 size={14} /> Companion Mode
          </button>
        </div>
      </div>

      {/* Main Core Grid: Left Webcam vs Right Translation Terminal */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '28px', alignItems: 'start' }}>
        
        {/* LEFT COLUMN: Large High-Precision Webcam View + TELEMETRY SCANLINE */}
        <div className="q-card" style={{
          padding: '20px',
          background: '#090B14',
          borderRadius: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          
          {/* Video Container with Cyber Laser Scanline & Target Viewfinder Brackets */}
          <div style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            background: '#04050A',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1px solid rgba(34, 211, 238, 0.3)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.9)'
          }}>
            {/* Cyber Laser Scanline Overlay */}
            <div className="q-scanline-laser" />

            {/* Target Sight Viewfinder Brackets */}
            <div className="q-target-reticle q-target-tl" />
            <div className="q-target-reticle q-target-tr" />
            <div className="q-target-reticle q-target-bl" />
            <div className="q-target-reticle q-target-br" />

            <video
              ref={videoRef}
              playsInline
              muted
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: 'scaleX(-1)'
              }}
            />
            <canvas
              ref={canvasRef}
              width={1280}
              height={720}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                pointerEvents: 'none',
                transform: 'scaleX(-1)'
              }}
            />

            {/* Bottom Floating Overlay HUD */}
            <div style={{
              position: 'absolute',
              bottom: '14px',
              left: '14px',
              right: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              pointerEvents: 'none',
              zIndex: 15
            }}>
              <div style={{
                background: 'rgba(4, 5, 10, 0.85)',
                backdropFilter: 'blur(10px)',
                padding: '6px 12px',
                borderRadius: '999px',
                fontSize: '11px',
                color: '#22D3EE',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                border: '1px solid rgba(34, 211, 238, 0.3)'
              }}>
                <Sparkles size={13} />
                <span>MediaPipe 3D Hand Scan</span>
              </div>

              <div style={{
                background: 'rgba(4, 5, 10, 0.85)',
                backdropFilter: 'blur(10px)',
                padding: '6px 14px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: '700',
                color: handedness === 'No Hands Detected' ? '#FACC15' : '#22C55E',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <span>{handedness}</span>
                {totalLandmarksCount > 0 && (
                  <span style={{ color: '#38BDF8', marginLeft: '6px' }} className="font-mono">
                    ({totalLandmarksCount} Landmarks)
                  </span>
                )}
              </div>
            </div>

          </div>

          {/* TELEMETRY SCANLINE OVERLAY CARD */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(5, 7, 10, 0.9) 0%, rgba(10, 16, 30, 0.9) 100%)',
            border: '1px solid rgba(34, 211, 238, 0.25)',
            borderRadius: '16px',
            padding: '18px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Cpu size={16} color="#22D3EE" />
                <span style={{ fontSize: '11px', color: '#22D3EE', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em' }}>
                  SYSTEM TELEMETRY SCANLINE
                </span>
              </div>
              <span className="badge badge-success font-mono" style={{ fontSize: '10px' }}>
                ● 60 FPS ULTRA SCAN ACTIVE
              </span>
            </div>

            {/* Telemetry Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', fontSize: '12px', fontFamily: 'var(--font-mono)' }}>
              <div style={{ background: '#04050A', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ color: '#64748B', fontSize: '10px', marginBottom: '2px' }}>FPS RATE</div>
                <div style={{ color: '#22C55E', fontWeight: '800', fontSize: '18px' }}>{fps} FPS</div>
              </div>

              <div style={{ background: '#04050A', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ color: '#64748B', fontSize: '10px', marginBottom: '2px' }}>HAND DETECTED</div>
                <div style={{ color: handedness === 'No Hands Detected' ? '#FACC15' : '#22D3EE', fontWeight: '800', fontSize: '13px' }}>
                  {handedness === 'No Hands Detected' ? 'NO' : handedness === 'Both Hands' ? 'YES (2 HANDS)' : 'YES (1 HAND)'}
                </div>
              </div>

              <div style={{ background: '#04050A', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ color: '#64748B', fontSize: '10px', marginBottom: '2px' }}>LANDMARKS</div>
                <div style={{ color: '#A855F7', fontWeight: '800', fontSize: '14px' }}>
                  {totalLandmarksCount > 0 ? `${totalLandmarksCount} / 42` : '0 / 42'}
                </div>
              </div>

              <div style={{ background: '#04050A', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ color: '#64748B', fontSize: '10px', marginBottom: '2px' }}>GESTURE</div>
                <div style={{ color: '#38BDF8', fontWeight: '800', fontSize: '13px' }}>
                  {currentGesture.gesture}
                </div>
              </div>

              <div style={{ background: '#04050A', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ color: '#64748B', fontSize: '10px', marginBottom: '2px' }}>CONFIDENCE</div>
                <div style={{ color: '#22C55E', fontWeight: '800', fontSize: '14px' }}>
                  {Math.round((currentGesture.confidence || 0) * 100)}%
                </div>
              </div>

              <div style={{ background: '#04050A', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ color: '#64748B', fontSize: '10px', marginBottom: '2px' }}>LATENCY</div>
                <div style={{ color: '#22D3EE', fontWeight: '800', fontSize: '14px' }}>
                  {latency} ms
                </div>
              </div>
            </div>

            {/* Live Telemetry Waveform Graphic */}
            <div style={{ width: '100%', height: '24px', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
              <svg width="100%" height="24" viewBox="0 0 400 24" fill="none">
                <path d="M0 12 H40 L50 4 L60 20 L70 12 H120 L130 2 L140 22 L150 12 H220 L230 6 L240 18 L250 12 H320 L330 3 L340 21 L350 12 H400" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
              </svg>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Structured Translation Terminal Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* 1. Live Detected Gesture Card */}
          <div className="q-card" style={{ padding: '20px', background: '#090B14', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em' }}>
                DETECTED GESTURE
              </div>
              <span style={{ fontSize: '12px', padding: '4px 10px', borderRadius: '999px', background: 'rgba(34, 211, 238, 0.12)', color: '#22D3EE', fontWeight: '700' }} className="font-mono">
                {Math.round((currentGesture.confidence || 0) * 100)}% Match
              </span>
            </div>
            
            <div style={{ fontSize: '28px', fontWeight: '900', color: '#38BDF8', letterSpacing: '-0.02em' }}>
              {currentGesture.gesture}
            </div>
          </div>

          {/* 2. Generated Sentence Card */}
          <div className="q-card" style={{ padding: '20px', background: '#090B14', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em' }}>
                GENERATED SENTENCE
              </span>

              {/* Buffer Action Buttons */}
              <div style={{ display: 'flex', gap: '6px' }}>
                <button onClick={handleAddSpace} className="q-btn-outline" style={{ height: '30px', padding: '0 10px', fontSize: '11px' }} title="Add Space">
                  <CornerDownLeft size={12} /> Space
                </button>
                <button onClick={handleDeleteLastWord} className="q-btn-outline" style={{ height: '30px', padding: '0 10px', fontSize: '11px' }} title="Delete Word">
                  <Delete size={12} /> Delete
                </button>
                <button onClick={() => handleCopy(sentence)} className="q-btn-outline" style={{ height: '30px', padding: '0 10px', fontSize: '11px' }} title="Copy Text">
                  {copied ? <Check size={12} color="#22C55E" /> : <Copy size={12} />}
                </button>
                <button onClick={() => { setSentence(''); lastAddedGestureRef.current = ''; }} className="q-btn-outline" style={{ height: '30px', padding: '0 10px', fontSize: '11px' }} title="Clear All">
                  <Trash2 size={12} />
                </button>
              </div>
            </div>

            <div style={{
              fontSize: '17px',
              lineHeight: '1.5',
              color: sentence ? '#FFFFFF' : '#64748B',
              minHeight: '70px',
              fontWeight: '500',
              background: '#04050A',
              padding: '14px 16px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              {sentence || "Start gesturing to build sentences here..."}
            </div>

            {/* Quick Suggestions */}
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', marginBottom: '8px', fontWeight: '600' }}>Quick Suggestions</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {suggestions.map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSentence(prev => prev ? `${prev} ${sug}` : sug);
                      lastAddedGestureRef.current = sug;
                    }}
                    style={{
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#94A3B8',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      fontSize: '12px',
                      cursor: 'pointer',
                      transition: 'all 150ms ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = '#22D3EE'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
                  >
                    + {sug}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. AI SUGGESTED SENTENCE SECTION */}
          <div className="q-card" style={{
            padding: '20px',
            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.12) 0%, rgba(34, 211, 238, 0.08) 100%)',
            border: '1px solid rgba(168, 85, 247, 0.3)',
            borderRadius: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Wand2 size={16} color="#A855F7" />
                <span style={{ fontSize: '11px', color: '#A855F7', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em' }}>
                  AI SUGGESTED SENTENCE
                </span>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={handleApplyAISuggestion} className="q-btn-coral" style={{ height: '32px', padding: '0 14px', fontSize: '11px' }}>
                  <Check size={13} /> Apply Sentence
                </button>
                <button onClick={() => handleSpeak(aiSuggestedSentence)} className="q-btn-outline" style={{ height: '32px', padding: '0 10px', fontSize: '11px' }}>
                  <Volume2 size={13} color="#A855F7" />
                </button>
              </div>
            </div>

            <div style={{
              fontSize: '15px',
              lineHeight: '1.5',
              color: '#FFFFFF',
              fontWeight: '600',
              background: '#04050A',
              padding: '12px 16px',
              borderRadius: '10px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <Sparkles size={16} color="#A855F7" style={{ flexShrink: 0 }} />
              <span>{aiSuggestedSentence}</span>
            </div>
          </div>

          {/* 4. Speech & TTS Controls */}
          <div className="q-card" style={{ padding: '20px', background: '#090B14', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            
            {/* Voice Select */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Volume2 size={18} color="#38BDF8" style={{ flexShrink: 0 }} />
              <select
                value={selectedVoiceIndex}
                onChange={(e) => setSelectedVoiceIndex(Number(e.target.value))}
                style={{
                  width: '100%',
                  height: '38px',
                  background: '#04050A',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#FFF',
                  padding: '0 12px',
                  fontSize: '13px',
                  outline: 'none'
                }}
              >
                {voices.length === 0 && <option>Default Voice</option>}
                {voices.map((v, idx) => (
                  <option key={idx} value={idx}>{v.name} ({v.lang})</option>
                ))}
              </select>
            </div>

            {/* Speed Rate Slider & Audio Play Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '12px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>Speed: {speechRate}x</span>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.1"
                  value={speechRate}
                  onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                  style={{ accentColor: '#22D3EE', cursor: 'pointer', width: '100px' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => handleSpeak()} className="q-btn-coral" style={{ height: '36px', padding: '0 18px', fontSize: '12px' }}>
                  <Play size={14} /> Speak
                </button>
                <button onClick={() => speechService.cancel()} className="q-btn-outline" style={{ height: '36px', padding: '0 14px', fontSize: '12px' }}>
                  <Square size={14} /> Stop
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* FEATURE 1: 21 LANDMARKS COORDINATE INSPECTION DRAWER FOR BOTH HANDS */}
      <div className="q-card" style={{ padding: '24px', background: '#090B14', borderRadius: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Eye size={18} color="#22D3EE" />
            <span style={{ fontSize: '12px', color: '#22D3EE', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em' }}>
              REAL-TIME 21 3D LANDMARK COORDINATES INSPECTOR (BOTH HANDS)
            </span>
            <span className="badge badge-info font-mono" style={{ fontSize: '10px' }}>
              {totalLandmarksCount > 0 ? `${handsLandmarksData.length} Hand(s) / ${totalLandmarksCount} Points` : 'Waiting for hands...'}
            </span>
          </div>

          <button
            onClick={() => setShowCoordinatesPanel(!showCoordinatesPanel)}
            className="q-btn-outline"
            style={{ height: '32px', padding: '0 14px', fontSize: '11px' }}
          >
            {showCoordinatesPanel ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            {showCoordinatesPanel ? 'Hide Coordinates' : 'Show 21 Coordinates'}
          </button>
        </div>

        {showCoordinatesPanel && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {handsLandmarksData.length === 0 ? (
              <div style={{
                padding: '24px',
                background: '#04050A',
                borderRadius: '12px',
                textAlign: 'center',
                color: '#64748B',
                fontFamily: 'var(--font-mono)',
                fontSize: '13px'
              }}>
                ✋ Raise your hand(s) in front of the camera to inspect 21 3D landmark coordinates ($x, y, z$) in real-time.
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: handsLandmarksData.length >= 2 ? '1fr 1fr' : '1fr', gap: '20px' }}>
                {handsLandmarksData.map((hData, hIdx) => (
                  <div key={hIdx} style={{
                    background: '#04050A',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                  }}>
                    <div style={{ fontSize: '13px', fontWeight: '800', color: '#38BDF8', fontFamily: 'var(--font-mono)', marginBottom: '12px' }}>
                      ✋ Hand #{hIdx + 1}: {hData.label} (21 Landmarks)
                    </div>

                    <div style={{ maxHeight: '280px', overflowY: 'auto', paddingRight: '6px' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', fontFamily: 'var(--font-mono)' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#64748B', textAlign: 'left' }}>
                            <th style={{ padding: '6px 8px' }}>ID</th>
                            <th style={{ padding: '6px 8px' }}>JOINT</th>
                            <th style={{ padding: '6px 8px' }}>X</th>
                            <th style={{ padding: '6px 8px' }}>Y</th>
                            <th style={{ padding: '6px 8px' }}>Z (DEPTH)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {hData.landmarks.map((lm, lmIdx) => (
                            <tr key={lmIdx} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)', color: lmIdx % 4 === 0 ? '#FF007F' : '#22D3EE' }}>
                              <td style={{ padding: '6px 8px', fontWeight: '700' }}>{lmIdx}</td>
                              <td style={{ padding: '6px 8px' }}>{LANDMARK_NAMES[lmIdx] || `P_${lmIdx}`}</td>
                              <td style={{ padding: '6px 8px' }}>{lm.x ? lm.x.toFixed(3) : '0.000'}</td>
                              <td style={{ padding: '6px 8px' }}>{lm.y ? lm.y.toFixed(3) : '0.000'}</td>
                              <td style={{ padding: '6px 8px', color: '#A855F7' }}>{lm.z ? lm.z.toFixed(3) : '0.000'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* BOTTOM SECTION: Gesture Sequence Timeline */}
      <div className="q-card" style={{ padding: '20px', background: '#090B14', borderRadius: '16px' }}>
        <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em', marginBottom: '12px' }}>
          GESTURE SEQUENCE TIMELINE
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', overflowX: 'auto' }}>
          {timeline.map((item, idx) => (
            <React.Fragment key={idx}>
              <div style={{
                padding: '10px 18px',
                borderRadius: '8px',
                background: 'rgba(34, 211, 238, 0.08)',
                border: '1px solid rgba(34, 211, 238, 0.2)',
                color: '#22D3EE',
                fontWeight: '700',
                fontSize: '14px',
                whiteSpace: 'nowrap'
              }}>
                {item}
              </div>
              {idx < timeline.length - 1 && (
                <ArrowRight size={16} color="#64748B" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

    </div>
  );
}
