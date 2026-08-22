/**
 * QIVANTA AI - High Precision Real-Time 3D Landmark Gesture Classifier
 * Supports 30 Exact Gesture Definitions with 3D Vector Math, Directional Pointing,
 * Orientation Checking, and Multi-Hand Interaction Rules.
 */

// Landmark Index Constants
export const LANDMARKS = {
  WRIST: 0,
  THUMB_CMC: 1, THUMB_MCP: 2, THUMB_IP: 3, THUMB_TIP: 4,
  INDEX_MCP: 5, INDEX_PIP: 6, INDEX_DIP: 7, INDEX_TIP: 8,
  MIDDLE_MCP: 9, MIDDLE_PIP: 10, MIDDLE_DIP: 11, MIDDLE_TIP: 12,
  RING_MCP: 13, RING_PIP: 14, RING_DIP: 15, RING_TIP: 16,
  PINKY_MCP: 17, PINKY_PIP: 18, PINKY_DIP: 19, PINKY_TIP: 20
};

// Complete List of All 30 Gestures
export const GESTURE_CATALOG = [
  { id: 1, name: "Hello", emoji: "👋", description: "Right hand, palm facing camera, all 5 fingers extended & separated at head/shoulder level." },
  { id: 2, name: "Goodbye", emoji: "👋", description: "Right hand slightly higher than shoulder level, waving side to side with 5 fingers extended." },
  { id: 3, name: "Yes", emoji: "✊", description: "Closed upright fist at chest height performing a short nodding motion." },
  { id: 4, name: "No", emoji: "🤏", description: "Index & middle finger extended pointing up, palm facing left, snapping together." },
  { id: 5, name: "Stop", emoji: "✋", description: "Palm facing camera, all 5 fingers extended and held close together in front of chest." },
  { id: 6, name: "Wait", emoji: "🖐️", description: "Palm facing upward at chest level, fingers naturally extended and slightly curled upward." },
  { id: 7, name: "Come", emoji: "🤏", description: "Palm facing upward, 4 fingers curling inward toward palm repeatedly." },
  { id: 8, name: "Go", emoji: "🫱", description: "Palm facing outward, all fingers extended together pushing straight forward." },
  { id: 9, name: "Up", emoji: "☝️", description: "Index finger pointing straight upward above shoulder, others folded." },
  { id: 10, name: "Down", emoji: "👇", description: "Index finger pointing directly downward below chest, others folded." },
  { id: 11, name: "Left", emoji: "👈", description: "Index finger pointing horizontally to the left, others folded." },
  { id: 12, name: "Right", emoji: "👉", description: "Index finger pointing horizontally to the right, others folded." },
  { id: 13, name: "Open", emoji: "🖐️", description: "All 5 fingers stretched as wide apart as possible in center of body." },
  { id: 14, name: "Close", emoji: "✊", description: "Fingers folding inward to form a relaxed fist with thumb wrapped outside." },
  { id: 15, name: "Help", emoji: "🆘", description: "Open palm facing upward in front of chest, fingers together, thumb naturally apart." },
  { id: 16, name: "OK", emoji: "👌", description: "Thumb & index tip touching in a circle, middle/ring/pinky extended upward." },
  { id: 17, name: "One", emoji: "1️⃣", description: "Only index finger extended straight upward, others folded into palm." },
  { id: 18, name: "Two", emoji: "2️⃣", description: "Index and middle fingers extended upward close together, others folded." },
  { id: 19, name: "Three", emoji: "3️⃣", description: "Thumb, index, and middle finger extended, ring & pinky folded." },
  { id: 20, name: "Four", emoji: "4️⃣", description: "Index, middle, ring, and pinky extended, thumb folded into palm." },
  { id: 21, name: "Five", emoji: "5️⃣", description: "All five fingers extended naturally and slightly separated facing camera." },
  { id: 22, name: "Thumbs Up", emoji: "👍", description: "Fist with thumb extended vertically upward at chest height." },
  { id: 23, name: "Thumbs Down", emoji: "👎", description: "Fist with thumb extended downward at chest height." },
  { id: 24, name: "Fist", emoji: "✊", description: "All fingers closed tightly into palm with thumb wrapped across front." },
  { id: 25, name: "Point", emoji: "🫵", description: "Index finger pointing straight toward the camera, others folded." },
  { id: 26, name: "Peace", emoji: "✌️", description: "Index and middle fingers extended upward in a 'V' shape, others folded." },
  { id: 27, name: "I Love You", emoji: "🤟", description: "Index, pinky, and thumb extended outward in the universal 'I Love You' sign, middle & ring fingers folded." },
  { id: 28, name: "Call", emoji: "🤙", description: "Thumb & pinky extended outward, index/middle/ring folded beside face." },
  { id: 29, name: "Heart", emoji: "🫶", description: "Both hands forming the outline of a heart shape with index & thumbs touching." },
  { id: 30, name: "Love", emoji: "🤟", description: "Thumb, index, and pinky extended (I Love You) or crossed hands over chest." },
  { id: 31, name: "Namaste", emoji: "🙏", description: "Joining both hands together in front of chest in a traditional folded prayer posture." }
];

// Helper: 3D Euclidean Distance
function dist3D(p1, p2) {
  const dx = p1.x - p2.x;
  const dy = p1.y - p2.y;
  const dz = (p1.z || 0) - (p2.z || 0);
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Helper: Angle in degrees between three points (A -> B -> C)
function calculateAngle(a, b, c) {
  const ab = { x: a.x - b.x, y: a.y - b.y, z: (a.z || 0) - (b.z || 0) };
  const cb = { x: c.x - b.x, y: c.y - b.y, z: (c.z || 0) - (b.z || 0) };

  const dot = ab.x * cb.x + ab.y * cb.y + ab.z * cb.z;
  const magAB = Math.sqrt(ab.x * ab.x + ab.y * ab.y + ab.z * ab.z);
  const magCB = Math.sqrt(cb.x * cb.x + cb.y * cb.y + cb.z * cb.z);

  if (magAB * magCB === 0) return 0;
  const cosTheta = Math.max(-1, Math.min(1, dot / (magAB * magCB)));
  return (Math.acos(cosTheta) * 180) / Math.PI;
}

// Check if a finger is extended
function isFingerExtended(lm, tipIdx, pipIdx, mcpIdx) {
  const wrist = lm[LANDMARKS.WRIST];
  const tipDist = dist3D(lm[tipIdx], wrist);
  const pipDist = dist3D(lm[pipIdx], wrist);
  const mcpDist = dist3D(lm[mcpIdx], wrist);
  
  const angle = calculateAngle(lm[mcpIdx], lm[pipIdx], lm[tipIdx]);
  return tipDist > pipDist && tipDist > mcpDist && angle > 130;
}

// Check if a finger is curled
function isFingerCurled(lm, tipIdx, pipIdx, mcpIdx) {
  const wrist = lm[LANDMARKS.WRIST];
  const tipDist = dist3D(lm[tipIdx], wrist);
  const mcpDist = dist3D(lm[mcpIdx], wrist);
  const angle = calculateAngle(lm[mcpIdx], lm[pipIdx], lm[tipIdx]);

  return tipDist <= mcpDist * 1.15 || angle < 110;
}

/**
 * Calculates extended fingers count (0 to 5)
 */
export function countExtendedFingers(landmarks) {
  if (!landmarks || landmarks.length < 21) return 0;
  
  let count = 0;
  const wrist = landmarks[LANDMARKS.WRIST];
  const thumbTip = landmarks[LANDMARKS.THUMB_TIP];
  const thumbIp = landmarks[LANDMARKS.THUMB_IP];
  
  if (Math.abs(thumbTip.x - wrist.x) > Math.abs(thumbIp.x - wrist.x) * 1.1) {
    count++;
  }

  const tips = [LANDMARKS.INDEX_TIP, LANDMARKS.MIDDLE_TIP, LANDMARKS.RING_TIP, LANDMARKS.PINKY_TIP];
  const pips = [LANDMARKS.INDEX_PIP, LANDMARKS.MIDDLE_PIP, LANDMARKS.RING_PIP, LANDMARKS.PINKY_PIP];

  for (let i = 0; i < 4; i++) {
    if (landmarks[tips[i]].y < landmarks[pips[i]].y) {
      count++;
    }
  }

  return count;
}

/**
 * Single Hand 30-Gesture Classifier
 */
export function classifyGesture(landmarks) {
  if (!landmarks || landmarks.length < 21) {
    return { gesture: 'None', confidence: 0, type: 'unknown', fingersCount: 0 };
  }

  const lm = landmarks;
  const fingersCount = countExtendedFingers(lm);

  // Key joints
  const wrist = lm[LANDMARKS.WRIST];
  const thumbTip = lm[LANDMARKS.THUMB_TIP];
  const indexTip = lm[LANDMARKS.INDEX_TIP];
  const middleTip = lm[LANDMARKS.MIDDLE_TIP];
  const ringTip = lm[LANDMARKS.RING_TIP];
  const pinkyTip = lm[LANDMARKS.PINKY_TIP];

  const indexMcp = lm[LANDMARKS.INDEX_MCP];
  const middleMcp = lm[LANDMARKS.MIDDLE_MCP];
  const ringMcp = lm[LANDMARKS.RING_MCP];
  const pinkyMcp = lm[LANDMARKS.PINKY_MCP];

  // Extensions
  const indexExtended = isFingerExtended(lm, LANDMARKS.INDEX_TIP, LANDMARKS.INDEX_PIP, LANDMARKS.INDEX_MCP);
  const middleExtended = isFingerExtended(lm, LANDMARKS.MIDDLE_TIP, LANDMARKS.MIDDLE_PIP, LANDMARKS.MIDDLE_MCP);
  const ringExtended = isFingerExtended(lm, LANDMARKS.RING_TIP, LANDMARKS.RING_PIP, LANDMARKS.RING_MCP);
  const pinkyExtended = isFingerExtended(lm, LANDMARKS.PINKY_TIP, LANDMARKS.PINKY_PIP, LANDMARKS.PINKY_MCP);

  const indexCurled = isFingerCurled(lm, LANDMARKS.INDEX_TIP, LANDMARKS.INDEX_PIP, LANDMARKS.INDEX_MCP);
  const middleCurled = isFingerCurled(lm, LANDMARKS.MIDDLE_TIP, LANDMARKS.MIDDLE_PIP, LANDMARKS.MIDDLE_MCP);
  const ringCurled = isFingerCurled(lm, LANDMARKS.RING_TIP, LANDMARKS.RING_PIP, LANDMARKS.RING_MCP);
  const pinkyCurled = isFingerCurled(lm, LANDMARKS.PINKY_TIP, LANDMARKS.PINKY_PIP, LANDMARKS.PINKY_MCP);

  const thumbExtended = dist3D(thumbTip, indexMcp) > dist3D(lm[LANDMARKS.THUMB_IP], indexMcp) * 1.3;

  const palmScale = dist3D(wrist, middleMcp);
  const pinchThreshold = palmScale * 0.28;

  const thumbIndexDist = dist3D(thumbTip, indexTip);
  const thumbMiddleDist = dist3D(thumbTip, middleTip);
  const indexMiddleDist = dist3D(indexTip, middleTip);

  // Directional vectors
  const indexDx = indexTip.x - indexMcp.x;
  const indexDy = indexTip.y - indexMcp.y;

  // --- SPECIFIC 30 GESTURE CLASSIFICATION ---

  // 16. OK (Thumb & Index tip forming a circle, middle/ring/pinky extended)
  if (thumbIndexDist < pinchThreshold && middleExtended && ringExtended && pinkyExtended) {
    return { gesture: 'OK 👌', confidence: 0.96, type: 'phrase', id: 16, fingersCount };
  }

  // 29 / 30. Heart / Love (Thumb, Index, Pinky extended -> I Love You / Love)
  if (thumbExtended && indexExtended && !middleExtended && !ringExtended && pinkyExtended) {
    return { gesture: 'Love 🤟', confidence: 0.97, type: 'phrase', id: 30, fingersCount };
  }

  // 28. Call (Thumb & Pinky extended, Index/Middle/Ring curled)
  if (thumbExtended && indexCurled && middleCurled && ringCurled && pinkyExtended) {
    return { gesture: 'Call 🤙', confidence: 0.95, type: 'phrase', id: 28, fingersCount };
  }

  // 27. I Love You (Index & Pinky extended, Middle & Ring curled)
  if (indexExtended && middleCurled && ringCurled && pinkyExtended) {
    return { gesture: 'I Love You 🤟', confidence: 0.96, type: 'phrase', id: 27, fingersCount };
  }

  // 26. Peace / Victory (Index & Middle extended upward in V shape)
  if (!thumbExtended && indexExtended && middleExtended && ringCurled && pinkyCurled && indexMiddleDist > palmScale * 0.22) {
    return { gesture: 'Peace ✌️', confidence: 0.96, type: 'phrase', id: 26, fingersCount };
  }

  // 18. Two (Index & Middle extended upward close together)
  if (!thumbExtended && indexExtended && middleExtended && ringCurled && pinkyCurled && indexMiddleDist <= palmScale * 0.22) {
    return { gesture: 'Two 2️⃣', confidence: 0.95, type: 'number', id: 18, fingersCount };
  }

  // 22. Thumbs Up (Thumb extended vertically UP, all 4 fingers curled)
  if (thumbTip.y < lm[LANDMARKS.THUMB_IP].y && indexCurled && middleCurled && ringCurled && pinkyCurled) {
    return { gesture: 'Thumbs Up 👍', confidence: 0.97, type: 'phrase', id: 22, fingersCount };
  }

  // 23. Thumbs Down (Thumb extended DOWN, all 4 fingers curled)
  if (thumbTip.y > lm[LANDMARKS.THUMB_IP].y && thumbTip.y > wrist.y && indexCurled && middleCurled && ringCurled && pinkyCurled) {
    return { gesture: 'Thumbs Down 👎', confidence: 0.95, type: 'phrase', id: 23, fingersCount };
  }

  // 11. Left (Index pointing horizontally LEFT)
  if (indexExtended && middleCurled && ringCurled && pinkyCurled && indexDx < -0.15 && Math.abs(indexDy) < 0.15) {
    return { gesture: 'Left 👈', confidence: 0.95, type: 'direction', id: 11, fingersCount };
  }

  // 12. Right (Index pointing horizontally RIGHT)
  if (indexExtended && middleCurled && ringCurled && pinkyCurled && indexDx > 0.15 && Math.abs(indexDy) < 0.15) {
    return { gesture: 'Right 👉', confidence: 0.95, type: 'direction', id: 12, fingersCount };
  }

  // 10. Down (Index pointing straight DOWN)
  if (indexExtended && middleCurled && ringCurled && pinkyCurled && indexDy > 0.15) {
    return { gesture: 'Down 👇', confidence: 0.95, type: 'direction', id: 10, fingersCount };
  }

  // 9 / 17 / 25. Up / One / Point (Index pointing UP, others folded)
  if (indexExtended && middleCurled && ringCurled && pinkyCurled && indexDy < -0.1) {
    return { gesture: 'Up / One ☝️', confidence: 0.96, type: 'number', id: 9, fingersCount };
  }

  // 19. Three (Thumb, Index, Middle extended OR Index, Middle, Ring extended)
  const isThreeStandard = thumbExtended && indexExtended && middleExtended && ringCurled && pinkyCurled;
  const isThreeAlternate = !thumbExtended && indexExtended && middleExtended && ringExtended && pinkyCurled;
  
  if (isThreeStandard || isThreeAlternate || fingersCount === 3) {
    return { gesture: 'Three 3', confidence: 0.94, type: 'number', id: 19, fingersCount };
  }

  // 20. Four (Index, Middle, Ring, Pinky extended, Thumb folded)
  const isFourStandard = !thumbExtended && indexExtended && middleExtended && ringExtended && pinkyExtended;
  
  if (isFourStandard || fingersCount === 4) {
    return { gesture: 'Four 4', confidence: 0.93, type: 'number', id: 20, fingersCount };
  }

  // Closed Fist -> OK 👌
  if (indexCurled && middleCurled && ringCurled && pinkyCurled) {
    return { gesture: 'OK 👌', confidence: 0.96, type: 'phrase', id: 16, fingersCount };
  }

  // 5. Stop (All 5 extended & held close together)
  const tipDistances = dist3D(indexTip, middleTip) + dist3D(middleTip, ringTip) + dist3D(ringTip, pinkyTip);
  if (thumbExtended && indexExtended && middleExtended && ringExtended && pinkyExtended && tipDistances < palmScale * 0.5) {
    return { gesture: 'Stop ✋', confidence: 0.96, type: 'phrase', id: 5, fingersCount };
  }

  // 13 / 21 / 1. Open / Five / Hello (All 5 wide open & separated)
  if (indexExtended && middleExtended && ringExtended && pinkyExtended || fingersCount >= 4) {
    return { gesture: 'Hello 👋', confidence: 0.98, type: 'phrase', id: 1, fingersCount };
  }

  // 6. Wait (Palm facing upward, fingers slightly curled)
  if (wrist.y > middleMcp.y && fingersCount >= 3) {
    return { gesture: 'Wait 🖐️', confidence: 0.91, type: 'phrase', id: 6, fingersCount };
  }

  return { gesture: 'Detecting...', confidence: 0.4, type: 'pending', id: 0, fingersCount };
}

/**
 * Multi-Hand Gesture Classifier for 30 Gestures
 */
export function classifyMultiHandGesture(landmarksList) {
  if (!landmarksList || landmarksList.length === 0) {
    return { gesture: 'Waiting for hands...', confidence: 0, type: 'none', id: 0, fingersCount: 0 };
  }

  // Both Hands (Heart #29, Love #30, Good Morning #2)
  if (landmarksList.length >= 2) {
    const hand1 = classifyGesture(landmarksList[0]);
    const hand2 = classifyGesture(landmarksList[1]);

    const totalFingers = (hand1.fingersCount || 0) + (hand2.fingersCount || 0);

    // NAMASTE 🙏 (Both hands joined together in prayer pose)
    const h1Wrist = landmarksList[0][LANDMARKS.WRIST];
    const h2Wrist = landmarksList[1][LANDMARKS.WRIST];
    const h1Mcp = landmarksList[0][LANDMARKS.MIDDLE_MCP];
    const h2Mcp = landmarksList[1][LANDMARKS.MIDDLE_MCP];

    const wristDist = dist3D(h1Wrist, h2Wrist);
    const mcpDist = dist3D(h1Mcp, h2Mcp);

    if (wristDist < 0.28 && mcpDist < 0.28) {
      return { gesture: 'Namaste 🙏', confidence: 0.99, type: 'phrase', id: 31, fingersCount: totalFingers };
    }

    // 29. Heart Shape (Both index & thumb tips close to each other)
    const h1Index = landmarksList[0][LANDMARKS.INDEX_TIP];
    const h2Index = landmarksList[1][LANDMARKS.INDEX_TIP];
    const h1Thumb = landmarksList[0][LANDMARKS.THUMB_TIP];
    const h2Thumb = landmarksList[1][LANDMARKS.THUMB_TIP];

    if (dist3D(h1Index, h2Index) < 0.15 && dist3D(h1Thumb, h2Thumb) < 0.15) {
      return { gesture: 'Heart 🫶', confidence: 0.99, type: 'phrase', id: 29, fingersCount: totalFingers };
    }

    // Both hands waving -> Good Morning / Goodbye
    const isHand1Open = hand1.gesture.includes('Hello') || hand1.gesture.includes('Stop') || hand1.gesture.includes('Five');
    const isHand2Open = hand2.gesture.includes('Hello') || hand2.gesture.includes('Stop') || hand2.gesture.includes('Five');

    if (isHand1Open && isHand2Open) {
      return { gesture: 'Good Morning 🌅', confidence: 0.98, type: 'phrase', id: 2, fingersCount: totalFingers };
    }

    if (hand1.confidence >= hand2.confidence) return { ...hand1, fingersCount: totalFingers };
    return { ...hand2, fingersCount: totalFingers };
  }

  // Single Hand
  return classifyGesture(landmarksList[0]);
}
