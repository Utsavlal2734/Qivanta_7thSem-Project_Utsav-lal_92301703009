# Setup: pip install mediapipe opencv-python

import os
import sys
import time
import urllib.request
import cv2
import mediapipe as mp
from mediapipe.tasks import python
from mediapipe.tasks.python import vision

# Model download details
MODEL_FILENAME = "gesture_recognizer.task"
MODEL_URL = "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task"

# Standard 21-point hand skeleton connection pairs
HAND_CONNECTIONS = [
    (0, 1), (1, 2), (2, 3), (3, 4),        # Thumb
    (0, 5), (5, 6), (6, 7), (7, 8),        # Index
    (5, 9), (9, 10), (10, 11), (11, 12),   # Middle
    (9, 13), (13, 14), (14, 15), (15, 16), # Ring
    (13, 17), (17, 18), (18, 19), (19, 20),# Pinky
    (0, 17)                                # Palm base
]

def ensure_model_exists(model_path):
    """Auto-downloads pre-trained MediaPipe Gesture Recognizer model if missing."""
    if not os.path.exists(model_path):
        print(f"[INFO] Model file '{model_path}' not found. Downloading...")
        print(f"[URL] {MODEL_URL}")
        try:
            urllib.request.urlretrieve(MODEL_URL, model_path)
            print("[INFO] Model downloaded successfully!")
        except Exception as e:
            print(f"[ERROR] Failed to download model: {e}")
            print(f"[ACTION REQUIRED] Please manually download the model from:\n{MODEL_URL}\nand save it as '{model_path}' in this folder.")
            sys.exit(1)

def count_extended_fingers(landmarks):
    """Calculates extended fingers count based on landmark position ratios."""
    count = 0
    
    # 1. Thumb check (tip 4 vs IP 3 x-distance relative to wrist 0)
    wrist = landmarks[0]
    thumb_tip = landmarks[4]
    thumb_ip = landmarks[3]
    if abs(thumb_tip.x - wrist.x) > abs(thumb_ip.x - wrist.x) * 1.1:
        count += 1

    # 2. Fingers (Index 8, Middle 12, Ring 16, Pinky 20) vs PIP (6, 10, 14, 18)
    finger_tips = [8, 12, 16, 20]
    finger_pips = [6, 10, 14, 18]

    for tip, pip in zip(finger_tips, finger_pips):
        if landmarks[tip].y < landmarks[pip].y:  # Tip is higher on screen than PIP joint
            count += 1

    return count

def draw_manual_skeleton(image, landmarks, color=(56, 189, 248), joint_color=(139, 92, 246)):
    """Draws 21-point hand skeleton manually with OpenCV without relying on mp.solutions."""
    h, w, _ = image.shape
    coords = []

    # Convert normalized landmarks to pixel coordinates
    for lm in landmarks:
        cx, cy = int(lm.x * w), int(lm.y * h)
        coords.append((cx, cy))

    # Draw connection lines
    for p1, p2 in HAND_CONNECTIONS:
        cv2.line(image, coords[p1], coords[p2], color, 2, cv2.LINE_AA)

    # Draw joint dots
    for cx, cy in coords:
        cv2.circle(image, (cx, cy), 5, joint_color, -1, cv2.LINE_AA)
        cv2.circle(image, (cx, cy), 6, (255, 255, 255), 1, cv2.LINE_AA)

def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    model_path = os.path.join(script_dir, MODEL_FILENAME)
    
    ensure_model_exists(model_path)

    # Initialize Gesture Recognizer in VIDEO mode for num_hands=2
    base_options = python.BaseOptions(model_asset_path=model_path)
    options = vision.GestureRecognizerOptions(
        base_options=base_options,
        running_mode=vision.RunningMode.VIDEO,
        num_hands=2
    )

    print("[INFO] Initializing MediaPipe Gesture Recognizer Tasks API...")
    recognizer = vision.GestureRecognizer.create_from_options(options)

    # Initialize OpenCV Webcam Capture
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        print("[ERROR] Could not open webcam (camera index 0).")
        sys.exit(1)

    print("[INFO] Webcam active! Press 'q' or 'ESC' to exit.")

    last_timestamp_ms = 0
    fps_time = time.time()
    fps_counter = 0
    fps_display = 0

    while cap.isOpened():
        success, frame = cap.read()
        if not success:
            print("[WARNING] Empty frame received from webcam.")
            continue

        # Mirror frame for natural selfie view
        frame = cv2.flip(frame, 1)
        h, w, _ = frame.shape

        # Calculate strictly increasing millisecond timestamp for VIDEO mode
        current_time_ms = int(time.time() * 1000)
        if current_time_ms <= last_timestamp_ms:
            current_time_ms = last_timestamp_ms + 1
        last_timestamp_ms = current_time_ms

        # Convert BGR to RGB for MediaPipe Tasks
        rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb_frame)

        # Recognize gestures in video frame
        result = recognizer.recognize_for_video(mp_image, current_time_ms)

        # FPS calculation
        fps_counter += 1
        if time.time() - fps_time >= 1.0:
            fps_display = fps_counter
            fps_counter = 0
            fps_time = time.time()

        # Semi-transparent overlay info panel
        overlay = frame.copy()
        panel_height = 140 if (result and result.gestures) else 90
        cv2.rectangle(overlay, (15, 15), (420, panel_height), (15, 23, 42), -1)
        cv2.addWeighted(overlay, 0.82, frame, 0.18, 0, frame)
        cv2.rectangle(frame, (15, 15), (420, panel_height), (255, 255, 255), 1)

        # Panel Header
        cv2.putText(frame, "QIVANTA AI | Gesture Recognizer", (25, 40),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.6, (56, 189, 248), 2, cv2.LINE_AA)
        cv2.putText(frame, f"FPS: {fps_display}", (340, 40),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1, cv2.LINE_AA)

        # Parse & render recognition results
        if result and result.gestures and len(result.gestures) > 0:
            for hand_idx in range(len(result.gestures)):
                gestures = result.gestures[hand_idx]
                landmarks = result.hand_landmarks[hand_idx]
                handedness = result.handedness[hand_idx][0].category_name if result.handedness else f"Hand {hand_idx+1}"

                # Top gesture & score
                top_gesture = gestures[0].category_name
                confidence = int(gestures[0].score * 100)

                # Extended fingers count
                fingers_count = count_extended_fingers(landmarks)

                # Draw skeleton manually with OpenCV
                draw_manual_skeleton(frame, landmarks)

                # Render text in info panel
                y_offset = 70 + hand_idx * 30
                info_str = f"[{handedness}] {top_gesture} ({confidence}%) | {fingers_count} Fingers"
                cv2.putText(frame, info_str, (25, y_offset),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.55, (34, 197, 94), 2, cv2.LINE_AA)
        else:
            # Handle "No hand detected" case gracefully
            cv2.putText(frame, "No hand detected", (25, 70),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.55, (245, 158, 11), 1, cv2.LINE_AA)

        # Show output window
        try:
            cv2.imshow("QIVANTA Real-Time Hand Gesture Recognizer", frame)
        except cv2.error as e:
            print(f"\n[ERROR] OpenCV GUI error: {e}")
            print("\n[SOLUTION] You have a headless version of OpenCV installed which lacks window display support.")
            print("Please run this command in PowerShell / CMD to fix it:\n")
            print("    pip uninstall -y opencv-python-headless opencv-python")
            print("    pip install opencv-python\n")
            break

        # Exit on 'q', 'Q', or ESC
        key = cv2.waitKey(1) & 0xFF
        if key == 27 or key == ord('q') or key == ord('Q'):
            print("[INFO] Exiting application...")
            break

    cap.release()
    cv2.destroyAllWindows()
    recognizer.close()

if __name__ == "__main__":
    main()
