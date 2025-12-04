# Vitnite - AI-Powered Fitness App

A comprehensive MERN stack fitness application with AI-powered workout and meal planning using Groq API.

## Features

- 🔐 **Authentication**: Email/password authentication with JWT
- 🎯 **Sport Type Selection**: GYM, Sport, Home Workout, Calisthenic
- 🤖 **AI-Powered Plans**: Personalized workout and meal plans via Groq API
- 🎮 **Gamification**: XP system, levels, streaks, and achievements
- 🌙 **Dark Mode**: Beautiful glassmorphism UI with neon accents
- 📱 **Responsive**: Works on all devices

## Tech Stack

### Backend
- Node.js & Express
- MongoDB with Mongoose
- JWT Authentication
- Groq AI API
- Bcrypt for password hashing

### Frontend
- React 18 with Vite
- React Router for navigation
- Framer Motion for animations
- Axios for API calls
- Lucide React for icons

## Getting Started

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)
- Groq API key

### Installation

1. Clone the repository
```bash
cd /home/axel/Project/vitnite
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Configure backend environment
Edit `backend/.env` with your credentials:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vitnite-fitness
JWT_SECRET=your_jwt_secret_key
GROQ_API_KEY=your_groq_api_key_here
```

4. Install frontend dependencies
```bash
cd ../frontend
npm install
```

5. Start MongoDB
```bash
# If using local MongoDB
mongod
```

6. Run the application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

7. Open your browser to `http://localhost:5173`

## Usage

1. **Register** - Create a new account
2. **Onboarding** - Select your sport type and complete the questionnaire
3. **AI Plan Generation** - Get personalized workout and meal plans
4. **Track Progress** - Complete workouts, earn XP, and unlock achievements
5. **Level Up** - Progress through levels and maintain your streak

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### User & Fitness
- `GET /api/user/profile` - Get user profile
- `POST /api/user/fitness-profile` - Save fitness profile
- `POST /api/user/progress` - Update XP and streak

### AI Plans
- `POST /api/ai/generate-plan` - Generate workout and meal plans
- `GET /api/ai/workout-plan` - Get active workout plan
- `GET /api/ai/meal-plan` - Get active meal plan

## Project Structure

```
vitnite/
├── backend/
│   ├── config/         # Database and Passport config
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API routes
│   ├── controllers/    # Route controllers
│   ├── services/       # Groq AI service
│   ├── middleware/     # Auth middleware
│   └── server.js       # Express server
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/      # Page components
│   │   ├── context/    # React contexts
│   │   ├── utils/      # API client
│   │   └── styles/     # CSS
│   └── index.html
└── README.md
```

## Gamification System

- **XP**: Earn 10 XP per completed exercise
- **Levels**: Level up every 100 XP
- **Streaks**: Track consecutive workout days
- **Achievements**: 
  - Level milestones (Level 5, 10, etc.)
  - Streak achievements (7 days, 30 days)
  - And more!

## Screenshots & Features

- Dark mode with glassmorphism effects
- Smooth animations using Framer Motion
- Responsive design for mobile and desktop
- Real-time progress tracking
- AI-generated workout tutorials

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using MERN Stack and Groq AI
