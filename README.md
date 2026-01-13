# IQRA' ACADEMY - Online Quran Learning Platform

A modern full-stack web application for online Quran classes with React frontend and FastAPI backend.

## Features

- 🎓 Student registration and authentication
- 📚 Multiple Quran learning programs
- 💳 Payment processing
- 📊 Student dashboard with statistics
- 📱 Responsive design
- 🔐 Secure authentication with JWT

## Tech Stack

### Frontend
- React 18
- Tailwind CSS
- React Router
- Axios
- Vite

### Backend
- FastAPI
- Python 3.9+
- JWT Authentication
- Pydantic for validation

## Project Structure

```
quran-online/
├── backend/
│   ├── main.py              # FastAPI application
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── context/         # Context providers
│   │   └── utils/           # Utility functions
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the FastAPI server:
```bash
python main.py
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new student
- `POST /api/auth/signin` - Sign in existing student
- `GET /api/me` - Get current user info

### Students
- `GET /api/students` - Get all students (requires auth)
- `GET /api/students/{id}` - Get student by ID
- `PUT /api/students/{id}` - Update student
- `DELETE /api/students/{id}` - Delete student

### Payment
- `POST /api/payment` - Process payment

### Statistics
- `GET /api/stats` - Get dashboard statistics

## Environment Variables

Create a `.env` file in the backend directory (optional for development):
```
SECRET_KEY=your-secret-key-here
```

## Production Deployment

### Backend
- Use a production ASGI server like Gunicorn with Uvicorn workers
- Set up proper CORS origins
- Use environment variables for sensitive data
- Consider using a real database (PostgreSQL, MongoDB, etc.)

### Frontend
- Build for production: `npm run build`
- Serve static files with a web server (Nginx, Apache)
- Configure API proxy if needed

## License

© 2024 IQRA' ACADEMY. All rights reserved.


