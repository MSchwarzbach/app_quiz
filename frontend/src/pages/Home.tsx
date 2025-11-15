import { useState, useEffect } from 'react';
import { QuizCard } from '../components/QuizCard';
import { api } from '../services/api';
import { storage } from '../services/storage';
import type { Quiz } from '../types';
import './Home.css';

export function Home() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [username, setUsername] = useState('');
  const [showUsernameModal, setShowUsernameModal] = useState(false);

  useEffect(() => {
    loadQuizzes();
    checkUser();
  }, []);

  async function loadQuizzes() {
    try {
      setLoading(true);
      const data = await api.getAllQuizzes();
      setQuizzes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load quizzes');
    } finally {
      setLoading(false);
    }
  }

  function checkUser() {
    const user = storage.getUser();
    if (!user) {
      setShowUsernameModal(true);
    }
  }

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    
    if (!username.trim()) {
      return;
    }

    try {
      const user = await api.createUser(username.trim());
      storage.saveUser(user);
      setShowUsernameModal(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create user');
    }
  }

  if (loading) {
    return (
      <div className="home">
        <div className="loading">Loading quizzes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home">
        <div className="error-message">
          <p>{error}</p>
          <button onClick={loadQuizzes} className="btn btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      {showUsernameModal && (
        <div className="modal-overlay">
          <div className="modal card">
            <h2>Welcome to AI Quiz App!</h2>
            <p>Please enter your name to get started:</p>
            <form onSubmit={handleCreateUser}>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your name"
                className="input"
                autoFocus
                required
              />
              <button type="submit" className="btn btn-primary">
                Get Started
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="hero">
        <h1>AI Development Quiz App</h1>
        <p className="hero-subtitle">
          Test your knowledge of AI agent design, prompt engineering, and model
          selection
        </p>
      </div>

      <section className="quiz-section">
        <h2>Available Quizzes</h2>
        <div className="quiz-grid">
          {quizzes.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} />
          ))}
        </div>
      </section>
    </div>
  );
}

