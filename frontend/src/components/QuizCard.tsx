import { Link } from 'react-router-dom';
import type { Quiz } from '../types';
import './QuizCard.css';

interface QuizCardProps {
  quiz: Quiz;
}

export function QuizCard({ quiz }: QuizCardProps) {
  return (
    <div className="quiz-card card">
      <h3>{quiz.title}</h3>
      <p className="quiz-description">{quiz.description}</p>
      <div className="quiz-card-footer">
        <span className="badge badge-primary">
          {quiz.questions.length} Questions
        </span>
        <Link to={`/quiz/${quiz.id}`} className="btn btn-primary">
          Start Quiz
        </Link>
      </div>
    </div>
  );
}

