# AI Development Quiz App

A comprehensive quiz application built with React and Node.js to help users test their knowledge of AI software development concepts including agent design, prompt engineering, and model selection.

## 🎯 Features

- **Clean Architecture**: Backend follows clean architecture principles with clear separation of concerns
- **Interactive Quiz Experience**: Take quizzes with immediate feedback and explanations
- **Progress Tracking**: Monitor your learning progress with detailed statistics
- **User Dashboard**: View quiz history and performance metrics
- **Persistent Storage**: Results saved to localStorage for cross-session tracking
- **Responsive Design**: Beautiful, modern UI that works on all devices

## 🏗️ Architecture

### Backend Structure

The backend follows **Domain-Driven Design** with Clean Architecture principles:

```
backend/
├── src/
│   ├── controllers/       # HTTP request handlers
│   │   ├── Quiz/         # Quiz domain controllers
│   │   └── User/         # User domain controllers
│   ├── useCases/         # Business logic layer
│   │   ├── Quiz/         # Quiz domain use cases
│   │   └── User/         # User domain use cases
│   ├── models/           # Domain entities and types
│   │   ├── Quiz/         # Quiz domain models
│   │   └── User/         # User domain models
│   ├── providers/        # Data and storage providers
│   │   ├── Quiz/         # Quiz data providers
│   │   └── User/         # User storage providers
│   ├── strategies/       # Shared strategies (feedback)
│   ├── routes/           # API route definitions
│   ├── constants/        # Application constants
│   └── index.ts          # Express server entry point
```

**Domain Organization**: Code is organized by business domain (Quiz, User) within each architectural layer for better modularity and maintainability.

### Frontend Structure

```
frontend/
├── src/
│   ├── components/       # Reusable UI components
│   ├── pages/           # Page-level components
│   ├── services/        # API and storage services
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Main app component
│   └── main.tsx         # React entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd app-quiz
```

2. **Install dependencies**

```bash
npm run install:all
```

This command will install dependencies for the root project, backend, and frontend.

### Running the Application

#### Development Mode

Run both backend and frontend concurrently:

```bash
npm run dev
```

Or run them separately:

**Backend** (runs on http://localhost:3001):
```bash
npm run dev:backend
```

**Frontend** (runs on http://localhost:3000):
```bash
npm run dev:frontend
```

#### Production Build

Build both projects:

```bash
npm run build
```

Start the backend:

```bash
cd backend
npm start
```

Serve the frontend build using your preferred static file server.

## 📚 API Endpoints

### Quiz Endpoints

- `GET /api/quizzes` - Get all available quizzes
- `GET /api/quizzes/:quizId` - Get a specific quiz by ID
- `POST /api/quizzes/:quizId/submit` - Submit quiz answers
  ```json
  {
    "userId": "string",
    "answers": [0, 1, 2, 1, 0]
  }
  ```

### User Endpoints

- `POST /api/users` - Create a new user
  ```json
  {
    "username": "string"
  }
  ```
- `GET /api/users/:userId/progress` - Get user progress

### Health Check

- `GET /health` - Check API status

## 🧪 Testing

Run tests for both backend and frontend:

```bash
npm test
```

Run tests separately:

```bash
npm run test:backend    # 41 tests across 6 test files
npm run test:frontend
```

### Test Coverage

Backend tests include:
- **Use Cases**: All business logic thoroughly tested
- **Strategies**: Feedback calculation tested
- **Edge Cases**: Invalid inputs, missing data, boundary conditions

## 🎨 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **UUID** - Unique identifier generation

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server

### Development
- **tsx** - TypeScript execution
- **Vitest** - Testing framework
- **ESModules** - Modern JavaScript modules

## 🎯 User Flow

1. User arrives at the home page
2. If first visit, user enters their name
3. User selects a quiz from available options
4. Quiz begins with the first question
5. User selects an answer and submits
6. System shows if answer is correct with explanation
7. User proceeds through all questions
8. Results are displayed with score and feedback
9. User can review all answers or retake the quiz
10. Dashboard shows progress and quiz history

## 🏆 Quiz Categories

- **Agent Fundamentals** - Test knowledge of AI agent design and implementation
- **Prompt Engineering** - Master the art of crafting effective prompts
- **Model Selection** - Learn how to choose the right AI model

## 📝 Code Standards

The codebase follows strict TypeScript and clean code principles:

- **Domain-Driven Design** for clear business boundaries
- **Clean Architecture** with layered separation
- **SOLID principles** for maintainable code
- **Dependency Injection** for loose coupling
- **Strategy Pattern** for flexible behavior
- **Guard Clauses** to reduce nesting
- **Lookup Tables** instead of complex conditionals
- **Extract Method** for better readability
- **Comprehensive error handling**
- **Type safety** throughout

## 🔧 Configuration

### Backend Configuration

Port and environment variables can be configured via environment variables:

```env
PORT=3001
```

### Frontend Configuration

The API base URL is configured in `frontend/src/services/api.ts`:

```typescript
const API_BASE_URL = 'http://localhost:3001/api';
```

## 📦 Project Structure

This is a monorepo using npm workspaces with three packages:
- Root: Workspace configuration and shared scripts
- Backend: Node.js API server
- Frontend: React application

## 🤝 Contributing

1. Follow the existing code architecture and patterns
2. Maintain TypeScript strict mode compliance
3. Write tests for new features
4. Follow the clean architecture principles
5. Update documentation as needed

## 📄 License

This project is built for educational purposes as part of an AI development learning platform.

## 🎓 Learning Objectives

This application demonstrates:
- Clean architecture implementation in Node.js
- React best practices with TypeScript
- RESTful API design
- State management and data persistence
- Modern development tooling
- User experience design for educational applications

---

Built with ❤️ for AI development education

