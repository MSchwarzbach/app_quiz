import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { api } from '../services/api';
import { storage } from '../services/storage';
import type { Quiz, QuizResult } from '../types';
import './Results.css';

export function Results() {
  const { quizId } = useParams<{ quizId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (quizId) {
      loadData(quizId);
    }
  }, [quizId]);

  async function loadData(id: string) {
    try {
      setLoading(true);
      setError(null);
      
      // First, try to get result from navigation state
      const stateResult = location.state?.result as QuizResult | undefined;
      
      // Get quiz data
      const quizData = await api.getQuizById(id);
      setQuiz(quizData);
      
      // Use state result if available, otherwise get from storage
      if (stateResult && stateResult.quizId === id) {
        setResult(stateResult);
      } else {
        const results = storage.getResultsByQuizId(id);
        if (results.length > 0) {
          setResult(results[results.length - 1]);
        } else {
          setError('No results found for this quiz. Please take the quiz first.');
        }
      }
    } catch (err) {
      console.error('Failed to load data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load results');
    } finally {
      setLoading(false);
    }
  }

  function getFeedbackColor(percentage: number): string {
    const colorMap = [
      { threshold: 90, color: 'excellent' },
      { threshold: 70, color: 'good' },
      { threshold: 50, color: 'fair' },
      { threshold: 0, color: 'poor' },
    ];

    const feedback = colorMap.find((item) => percentage >= item.threshold);
    return feedback?.color ?? 'poor';
  }

  if (loading) {
    return (
      <div className="results-page">
        <div className="loading">Loading results...</div>
      </div>
    );
  }

  if (!quiz || !result) {
    return (
      <div className="results-page">
        <div className="error-message">
          <p>{error || 'Results not found'}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button onClick={() => navigate('/')} className="btn btn-primary">
              Back to Home
            </button>
            {quizId && (
              <Link to={`/quiz/${quizId}`} className="btn btn-secondary">
                Take Quiz
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  const feedbackColor = getFeedbackColor(result.percentage);

  return (
    <div className="results-page">
      <div className="results-header">
        <h1>Quiz Completed!</h1>
        <p className="quiz-title">{quiz.title}</p>
      </div>

      <div className={`score-card card ${feedbackColor}`}>
        <div className="score-circle">
          <div className="score-value">{result.percentage}%</div>
          <div className="score-label">Score</div>
        </div>
        
        <div className="score-details">
          <div className="score-stat">
            <span className="stat-label">Correct Answers</span>
            <span className="stat-value">
              {result.correctAnswers} / {result.totalQuestions}
            </span>
          </div>
          
          <div className="score-feedback">
            <p>{result.feedback}</p>
          </div>
        </div>
      </div>

      <div className="answers-review card">
        <h2>Review Your Answers</h2>
        
        <div className="answers-list">
          {quiz.questions.map((question, index) => {
            const userAnswer = result.answers[index];
            const isCorrect = userAnswer.isCorrect;
            
            return (
              <div key={question.id} className={`answer-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                <div className="answer-header">
                  <span className="answer-number">Question {index + 1}</span>
                  <span className={`answer-badge badge ${isCorrect ? 'badge-success' : 'badge-error'}`}>
                    {isCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
                
                <p className="answer-question">{question.question}</p>
                
                <div className="answer-options">
                  <div className={`answer-option ${!isCorrect ? 'incorrect' : ''}`}>
                    <strong>Your answer:</strong> {question.options[userAnswer.selectedAnswer]}
                  </div>
                  {!isCorrect && (
                    <div className="answer-option correct">
                      <strong>Correct answer:</strong> {question.options[question.correctAnswer]}
                    </div>
                  )}
                </div>
                
                <div className="answer-explanation">
                  <strong>Explanation:</strong> {question.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="results-actions">
        <Link to={`/quiz/${quizId}`} className="btn btn-primary">
          Retake Quiz
        </Link>
        <Link to="/" className="btn btn-secondary">
          Back to Home
        </Link>
        <Link to="/dashboard" className="btn btn-secondary">
          View Dashboard
        </Link>
      </div>
    </div>
  );
}

