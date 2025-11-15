import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProgressBar } from '../components/ProgressBar';
import { api } from '../services/api';
import { storage } from '../services/storage';
import type { Quiz as QuizType } from '../types';
import './Quiz.css';

export function Quiz() {
  const { quizId } = useParams<{ quizId: string }>();
  const navigate = useNavigate();
  
  const [quiz, setQuiz] = useState<QuizType | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (quizId) {
      loadQuiz(quizId);
    }
  }, [quizId]);

  async function loadQuiz(id: string) {
    try {
      setLoading(true);
      const data = await api.getQuizById(id);
      setQuiz(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load quiz');
    } finally {
      setLoading(false);
    }
  }

  function handleAnswerSelect(answerIndex: number) {
    if (showExplanation) return;
    setSelectedAnswer(answerIndex);
  }

  function handleSubmitAnswer() {
    if (!canSubmitAnswer()) return;

    setShowExplanation(true);
    setAnswers([...answers, selectedAnswer!]);
  }

  function handleNextQuestion() {
    if (!quiz) return;

    const isLastQuestion = currentQuestionIndex >= quiz.questions.length - 1;
    
    if (isLastQuestion) {
      handleFinishQuiz();
      return;
    }

    moveToNextQuestion();
  }

  function canSubmitAnswer(): boolean {
    return selectedAnswer !== null && quiz !== null;
  }

  function moveToNextQuestion(): void {
    setCurrentQuestionIndex(currentQuestionIndex + 1);
    setSelectedAnswer(null);
    setShowExplanation(false);
  }

  function getOptionClass(
    index: number,
    selected: number | null,
    correct: number,
    showResult: boolean
  ): string {
    const classes = ['option'];
    
    const isSelected = selected === index;
    const isCorrect = index === correct;
    
    if (isSelected) {
      classes.push('selected');
    }
    
    if (showResult) {
      if (isCorrect) {
        classes.push('correct');
      }
      if (isSelected && !isCorrect) {
        classes.push('incorrect');
      }
    }
    
    return classes.join(' ');
  }

  async function handleFinishQuiz() {
    if (!quiz || !quizId) return;

    const user = storage.getUser();
    if (!user) {
      navigate('/');
      return;
    }

    try {
      const result = await api.submitQuiz(quizId, user.id, answers);
      
      storage.saveResult(result);
      
      await new Promise(resolve => setTimeout(resolve, 100));
      
      navigate(`/results/${quizId}`, { state: { result } });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit quiz');
    }
  }

  if (loading) {
    return (
      <div className="quiz-page">
        <div className="loading">Loading quiz...</div>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="quiz-page">
        <div className="error-message">
          <p>{error || 'Quiz not found'}</p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;

  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <h1>{quiz.title}</h1>
        <ProgressBar
          current={currentQuestionIndex + 1}
          total={quiz.questions.length}
        />
      </div>

      <div className="question-card card">
        <h2 className="question-text">{currentQuestion.question}</h2>
        
        <div className="options-container">
          {currentQuestion.options.map((option, index) => {
            const optionClass = getOptionClass(
              index,
              selectedAnswer,
              currentQuestion.correctAnswer,
              showExplanation
            );

            return (
              <button
                key={index}
                className={optionClass}
                onClick={() => handleAnswerSelect(index)}
                disabled={showExplanation}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{option}</span>
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className={`explanation ${selectedAnswer === currentQuestion.correctAnswer ? 'success' : 'error'}`}>
            <h3>
              {selectedAnswer === currentQuestion.correctAnswer
                ? '✓ Correct!'
                : '✗ Incorrect'}
            </h3>
            <p>{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="quiz-actions">
          {!showExplanation ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedAnswer === null}
              className="btn btn-primary"
            >
              Submit Answer
            </button>
          ) : (
            <button onClick={handleNextQuestion} className="btn btn-success">
              {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

