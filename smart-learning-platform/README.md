# Smart Learning Platform

This is a MERN stack application with AI chatbot integration for a Smart Learning Platform, featuring Teacher and Student roles.

## Project Structure

- `frontend/`: React.js application
- `backend/`: Node.js/Express.js API
- `ai-service/`: Python FastAPI AI microservice

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd smart-learning-platform
```

### 2. Backend Setup

Navigate to the `backend` directory, install dependencies, and start the server.

```bash
cd backend
npm install
# Create a .env file based on .env.example
# cp .env.example .env (Assuming .env.example will be created later)
# Fill in MONGO_URI and JWT_SECRET
npm start
```

### 3. Frontend Setup

Navigate to the `frontend` directory, install dependencies, and start the development server.

```bash
cd frontend
npm install
npm run dev
```

### 4. AI Service Setup

Navigate to the `ai-service` directory, install dependencies, and start the FastAPI server.

```bash
cd ai-service
pip install -r requirements.txt
# Create a .env file based on .env.example
# cp .env.example .env (Assuming .env.example will be created later)
# Fill in AI_SERVICE_PORT if different from default (8000)
python main.py
```

### Environment Variables

Each service (`backend`, `ai-service`) will have its own `.env` file for configuration.

- **`backend/.env`**:
  - `PORT`: Port for the backend server (e.g., 5000)
  - `MONGO_URI`: MongoDB connection string
  - `JWT_SECRET`: Secret key for JWT authentication

- **`ai-service/.env`**:
  - `AI_SERVICE_PORT`: Port for the AI service (e.g., 8000)

## Features

- Role-based authentication (Teacher / Student)
- Secure APIs with JWT
- Separate dashboards for Teacher and Student
- Notes upload and storage
- Quiz creation, storage, and evaluation
- Test reattempt feature
- Performance tracking per student
- AI chatbot UI for students
- Teacher quiz approval workflow
