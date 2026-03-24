# Decentralized Voting System

A microservices-based full-stack voting application.

## Architecture
- **Frontend**: Vite + React (UI for Voters and Admins)
- **API Gateway**: Express (Routes requests to services)
- **User Service**: Express + MongoDB (Handles user registration & JWT auth)
- **Election Service**: Express + MongoDB (Manages elections and candidates)
- **Vote Service**: Express + MongoDB (Securely tracks votes, handles immutability logic)
- **Notification Service**: Express (Sends simulated notifications on votes)

## Installation & Setup

You can run this project using **Docker (Recommended)** or **Manual Local Setup**.

### Option 1: Running with Docker (Recommended)
This approach handles all networking, database setup, and environment variables automatically.
1. Ensure you have Docker and Docker Compose installed.
2. Clone the repository:
   ```bash
   git clone https://github.com/ShreyasSondur/Voting-System.git
   cd Voting-System
   ```
3. Build and start the containers:
   ```bash
   docker compose up -d --build
   ```
4. Access the API gateway at `http://localhost:5000` and the frontend usually at `http://localhost:5173` (depending on your Vite config).

### Option 2: Running Locally (Without Docker)
If you don't have Docker installed, you can run each microservice and the frontend individually using Node.js.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ShreyasSondur/Voting-System.git
   cd Voting-System
   ```

2. **Start the API Gateway:**
   ```bash
   cd api-gateway
   npm install
   npm start
   ```

3. **Start the User Service:**
   Open a new terminal window.
   ```bash
   cd user-service
   npm install
   npm start
   ```

4. **Start the Election Service:**
   Open a new terminal window.
   ```bash
   cd election-service
   npm install
   npm start
   ```

5. **Start the Vote Service:**
   Open a new terminal window.
   ```bash
   cd vote-service
   npm install
   npm start
   ```

6. **Start the Notification Service:**
   Open a new terminal window.
   ```bash
   cd notification-service
   npm install
   npm start
   ```

7. **Start the Frontend:**
   Open a new terminal window.
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

**Important Notes for Local Setup:**
- By default, the services look for the cloud MongoDB URI provided in their `.env` files.
- The API Gateway runs on port `5000`, User Service on `5001`, Election Service on `5002`, Vote Service on `5003`, and Notification Service on `5004`.
- The frontend will be available at `http://localhost:5173`.
