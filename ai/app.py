from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from typing import List
import uvicorn
import cv2
import numpy as np
import face_recognition
from ultralytics import YOLO
import os
import pickle

app = FastAPI(title="Sentinel Vision AI Service")

# Directories for storing face data
KNOWN_FACES_DIR = "known_faces"
if not os.path.exists(KNOWN_FACES_DIR):
    os.makedirs(KNOWN_FACES_DIR)

# Load YOLOv8 model
try:
    # 'yolov8n.pt' is the Nano version (fastest)
    model = YOLO('yolov8n.pt') 
except Exception as e:
    print(f"Error loading YOLO model: {e}")

def load_known_faces():
    """
    Loads all saved face encodings from the known_faces directory.
    """
    known_encodings = []
    known_ids = []
    
    for filename in os.listdir(KNOWN_FACES_DIR):
        if filename.endswith(".pkl"):
            with open(os.path.join(KNOWN_FACES_DIR, filename), "rb") as f:
                data = pickle.load(f)
                known_encodings.append(data["encoding"])
                known_ids.append(data["id"])
    
    return known_encodings, known_ids

@app.get("/")
async def root():
    return {"status": "online", "message": "AI Service is ready for camera feed"}

@app.post("/register-face")
async def register_face(student_id: str = Form(...), file: UploadFile = File(...)):
    """
    Receives a student photo, generates a face encoding, and saves it.
    """
    contents = await file.read()
    nparr = np.frombuffer(contents, np.uint8)
    image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    
    # Convert BGR (OpenCV) to RGB (face_recognition)
    rgb_image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    
    # Generate encoding
    encodings = face_recognition.face_encodings(rgb_image)
    
    if len(encodings) == 0:
        raise HTTPException(status_code=400, detail="No face detected in the registration photo")
    
    # Save the first face found
    data = {"id": student_id, "encoding": encodings[0]}
    with open(os.path.join(KNOWN_FACES_DIR, f"{student_id}.pkl"), "wb") as f:
        pickle.dump(data, f)
        
    return {"message": f"Face registered for student {student_id}"}

@app.post("/process-frame")
async def process_frame(file: UploadFile = File(...)):
    """
    Receives a video frame from CCTV/Webcam, performs recognition and behavior analysis.
    """
    contents = await file.read()
    nparr = np.frombuffer(contents, np.uint8)
    frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

    # 1. Face Recognition
    known_encodings, known_ids = load_known_faces()
    recognized_students = []
    
    if known_encodings:
        rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        face_locations = face_recognition.face_locations(rgb_frame)
        face_encodings = face_recognition.face_encodings(rgb_frame, face_locations)
        
        for encoding in face_encodings:
            matches = face_recognition.compare_faces(known_encodings, encoding, tolerance=0.6)
            if True in matches:
                first_match_index = matches.index(True)
                student_id = known_ids[first_match_index]
                recognized_students.append(student_id)

    # 2. Behavior Detection (YOLOv8)
    results = model(frame, verbose=False)
    detections = []
    
    for result in results:
        for box in result.boxes:
            class_id = int(box.cls)
            conf = float(box.conf)
            
            # COCO Classes: 67 = cell phone, 0 = person
            if class_id == 67:
                detections.append({"type": "mobile_usage", "confidence": conf})
            
            # Logic for 'sleeping' usually involves checking if person box aspect ratio 
            # or if 'closed eyes' (requires a more specific model, using YOLO as proxy here)

    return {
        "recognized_students": list(set(recognized_students)), # Unique IDs
        "behaviors": detections,
        "total_faces_detected": len(recognized_students)
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
