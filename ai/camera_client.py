import cv2
import requests
import time
import numpy as np
import os

# Configuration
BACKEND_URL = "http://localhost:5000/api/attendance/process"
CAMERA_INDEX = 0  # 0 is usually the integrated webcam
PROCESS_INTERVAL = 3  # Send a frame every 3 seconds to avoid overloading
WINDOW_NAME = "Sentinel Vision - Live CCTV Feed"

def run_camera():
    # Initialize Camera
    cap = cv2.VideoCapture(CAMERA_INDEX)
    
    if not cap.isOpened():
        print(f"Error: Could not open camera at index {CAMERA_INDEX}")
        return

    print("Camera feed started. Sending data to Node.js Backend.")
    print("Press 'q' to quit.")
    
    last_process_time = 0
    results = {"recognized_students": [], "behaviors": []}

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        current_time = time.time()
        
        # Process frame every 'PROCESS_INTERVAL' seconds
        if current_time - last_process_time > PROCESS_INTERVAL:
            # Convert frame to bytes for transmission
            _, img_encoded = cv2.imencode('.jpg', frame)
            
            try:
                # IMPORTANT: We send to BACKEND (Port 5000), not directly to AI
                files = {'frame': ('frame.jpg', img_encoded.tobytes(), 'image/jpeg')}
                response = requests.post(BACKEND_URL, files=files, timeout=10)
                
                if response.status_code == 200:
                    data = response.json()
                    # The backend returns the AI results in the 'results' field
                    results = data.get("results", {"recognized_students": [], "behaviors": []})
                    print(f"Server Response: {results}")
                else:
                    print(f"Backend Error: {response.status_code} - {response.text}")
                    
            except Exception as e:
                print(f"Connection Error: {e}")
            
            last_process_time = current_time

        # Overlay Results on Frame
        # Draw recognized students
        y_offset = 30
        for student_id in results.get("recognized_students", []):
            cv2.putText(frame, f"Student: {student_id}", (10, y_offset), 
                        cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
            y_offset += 30

        # Draw detected behaviors
        for behavior in results.get("behaviors", []):
            label = f"ALERT: {behavior['type']} ({int(behavior['confidence']*100)}%)"
            cv2.putText(frame, label, (10, y_offset), 
                        cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 255), 2)
            y_offset += 30

        # Display the feed
        cv2.imshow(WINDOW_NAME, frame)

        # Quit on 'q' key
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    # Cleanup
    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    run_camera()
