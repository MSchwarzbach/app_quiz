import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { storage } from '../services/storage';
import type { UserProgress, QuizResult, Quiz } from '../types';
import './Dashboard.css';

export function Dashboard() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [results, setResults] = useState<QuizResult[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  async function loadDashboardData() {
    try {
      setLoading(true);
      
      const user = storage.getUser();
      if (!user) {
        return;
      }

      // Load results from localStorage
      const storedResults = storage.getResults();
      setResults(storedResults);

      // Calculate progress from localStorage results (not from backend)
      const calculatedProgress = calculateProgressFromResults(user.id, storedResults);
      setProgress(calculatedProgress);

      // Load quizzes
      const quizzesData = await api.getAllQuizzes();
      setQuizzes(quizzesData);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  }

  function calculateProgressFromResults(userId: string, results: QuizResult[]): UserProgress {
    if (results.length === 0) {
      return {
        userId,
        quizzesCompleted: 0,
        totalAttempts: 0,
        averageScore: 0,
        lastActivityAt: new Date(),
      };
    }

    // Count unique quizzes
    const uniqueQuizzes = new Set(results.map((r) => r.quizId));
    
    // Calculate average score
    const totalScore = results.reduce((sum, r) => sum + r.percentage, 0);
    const averageScore = Math.round(totalScore / results.length);

    return {
      userId,
      quizzesCompleted: uniqueQuizzes.size,
      totalAttempts: results.length,
      averageScore,
      lastActivityAt: new Date(), // Could track this in localStorage if needed
    };
  }

  function getQuizTitle(quizId: string): string {
    const quiz = quizzes.find((q) => q.id === quizId);
    return quiz?.title || quizId;
  }

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  const user = storage.getUser();

  if (!user) {
    return (
      <div className="dashboard-page">
        <div className="error-message">
          <p>Please create a user profile first</p>
          <Link to="/" className="btn btn-primary">
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Welcome back, {user.username}! 👋</h1>
        <p>Track your learning progress and quiz history</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <div className="stat-value">{progress?.quizzesCompleted || 0}</div>
            <div className="stat-label">Quizzes Completed</div>
          </div>
        </div>

        <div className="stat-card card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <div className="stat-value">{progress?.totalAttempts || 0}</div>
            <div className="stat-label">Total Attempts</div>
          </div>
        </div>

        <div className="stat-card card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <div className="stat-value">{progress?.averageScore || 0}%</div>
            <div className="stat-label">Average Score</div>
          </div>
        </div>
      </div>

      {results.length > 0 ? (
        <div className="recent-results card">
          <h2>Recent Quiz Results</h2>
          <div className="results-table">
            <div className="table-header">
              <div className="table-cell">Quiz</div>
              <div className="table-cell">Score</div>
              <div className="table-cell">Percentage</div>
              <div className="table-cell">Action</div>
            </div>
            {results.slice().reverse().slice(0, 10).map((result, index) => (
              <div key={index} className="table-row">
                <div className="table-cell">
                  <strong>{getQuizTitle(result.quizId)}</strong>
                </div>
                <div className="table-cell">
                  {result.correctAnswers} / {result.totalQuestions}
                </div>
                <div className="table-cell">
                  <span
                    className={`badge ${
                      result.percentage >= 70
                        ? 'badge-success'
                        : result.percentage >= 50
                        ? 'badge-warning'
                        : 'badge-error'
                    }`}
                  >
                    {result.percentage}%
                  </span>
                </div>
                <div className="table-cell">
                  <Link
                    to={`/results/${result.quizId}`}
                    className="btn-link"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="empty-state card">
          <div className="empty-icon">📝</div>
          <h3>No quiz attempts yet</h3>
          <p>Start taking quizzes to see your progress here!</p>
          <Link to="/" className="btn btn-primary">
            Browse Quizzes
          </Link>
        </div>
      )}
    </div>
  );
}

