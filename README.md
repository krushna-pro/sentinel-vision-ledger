# Sentinel Vision Ledger - Backend System

Welcome to the backend architecture for the **Blockchain-Based Smart Attendance and Student Behavior Analytics System**. This system is designed with a modular, production-ready architecture using Node.js, Python, and Solidity.

## 🏗️ System Architecture

1.  **Node.js API Gateway (Brain)**: Manages authentication, database, and coordinates between AI and Blockchain.
2.  **Python AI Microservice (Eyes)**: Processes video frames for face recognition and behavior detection.
3.  **Blockchain Layer (Vault)**: Stores immutable logs of attendance on the Ethereum/Polygon blockchain.
4.  **MongoDB (Memory)**: Stores user profiles, student data, and attendance history.

---

## 🛠️ Step-by-Step Installation Guide

### 1. Install Node.js
*   **Why?** It's the engine that runs our main backend API.
*   **How?** Download and install from [nodejs.org](https://nodejs.org/). Choose the "LTS" version.
*   **Test:** Open your terminal and type `node -v`. It should show a version number.

### 2. Install Python
*   **Why?** Our AI models (YOLOv8, Face Recognition) run on Python.
*   **How?** Download from [python.org](https://www.python.org/). **IMPORTANT:** During installation, check the box that says "Add Python to PATH".
*   **Test:** Type `python --version` in terminal.

### 3. Install MongoDB
*   **Why?** It's our database for storing student info and logs.
*   **How?** Download [MongoDB Community Server](https://www.mongodb.com/try/download/community) and [MongoDB Compass](https://www.mongodb.com/try/download/compass) (the visual UI).
*   **Setup:** Once installed, the server usually runs automatically on `localhost:27017`.

### 4. Setup MetaMask & Blockchain
*   **Why?** MetaMask is your digital wallet to interact with the blockchain.
*   **How?** Install the MetaMask extension in Chrome/Brave.
*   **Create Wallet:** Follow prompts to create a new wallet. Save your Secret Recovery Phrase safely!
*   **Testnet:** We use "Hardhat" for local development, so you don't need real money.

---

## 🚀 Getting Started

### Step 1: Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your MONGODB_URI and JWT_SECRET
npm run dev
```

### Step 2: AI Service Setup
```bash
cd ai
pip install -r requirements.txt
# Download YOLOv8 weights (yolov8n.pt) if not present
python app.py
```

### Step 3: Blockchain Setup
```bash
cd blockchain
npm install
npx hardhat node  # Starts a local blockchain
npx hardhat run scripts/deploy.js --network localhost # Deploys contract
```

---

## 🔒 Security Features
*   **JWT Authentication**: Secure login tokens.
*   **Bcrypt**: Passwords are never stored in plain text.
*   **Helmet**: Protects against common web vulnerabilities.
*   **RBAC**: Only Admins can register students; Teachers can mark attendance.

## 📊 API Documentation
A Postman collection is provided in `/docs/postman_collection.json`.

### Main Endpoints:
*   `POST /api/auth/register`: Register Admin/Teacher
*   `POST /api/auth/login`: Get Access Token
*   `POST /api/students`: Register Student (Admin only)
*   `POST /api/attendance/process`: Send CCTV frame for AI processing
*   `GET /api/reports/pdf`: Download attendance report

---

## 🧑‍🏫 Beginner Tips
*   **Common Error:** "Connection refused" to MongoDB? Make sure the MongoDB service is running in your Windows Services.
*   **AI Error:** "No module named..."? Run `pip install -r requirements.txt` again.
*   **Blockchain Error:** "Insufficient funds"? Make sure you are using the private key from the Hardhat local node list.

---

Developed with ❤️ by Your Senior Mentor.
