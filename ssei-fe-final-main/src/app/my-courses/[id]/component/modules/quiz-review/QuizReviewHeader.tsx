import React from 'react';
import { IAttempt } from 'interfaces/quiz';

interface QuizReviewHeaderProps {
  attempt: IAttempt;
  grade: number;
  maxGrade: number;
}

const QuizReviewHeader: React.FC<QuizReviewHeaderProps> = ({ attempt, grade, maxGrade }) => {
  const formatTime = (timestamp: number) => {
    if (!timestamp || timestamp <= 0) {
      return 'Not completed';
    }
    return new Date(timestamp * 1000).toLocaleString();
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Quiz Review</h1>
          <p className="text-blue-100">Attempt #{attempt.attempt} • Completed {formatTime(attempt.timefinish)}</p>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold mb-1">
            {(grade || 0).toFixed(1)}/{maxGrade}
          </div>
          <div className="text-blue-100">
            {(((grade || 0) / maxGrade) * 100).toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizReviewHeader;
