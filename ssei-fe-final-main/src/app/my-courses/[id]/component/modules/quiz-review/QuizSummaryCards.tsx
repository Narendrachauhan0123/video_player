import React from 'react';
import { IAttempt } from 'interfaces/quiz';

interface QuizSummaryCardsProps {
  grade: number;
  maxGrade: number;
  correctAnswers: number;
  totalQuestions: number;
  attempt: IAttempt;
}

const QuizSummaryCards: React.FC<QuizSummaryCardsProps> = ({ 
  grade, 
  maxGrade, 
  correctAnswers, 
  totalQuestions, 
  attempt 
}) => {
  const getGradeColor = (grade: number, maxGrade: number) => {
    const percentage = (grade / maxGrade) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">Score</h3>
            <p className={`text-2xl font-bold ${getGradeColor(grade || 0, maxGrade)}`}>
              {(grade || 0).toFixed(1)}/{maxGrade}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">Correct Answers</h3>
            <p className="text-2xl font-bold text-gray-900">
              {correctAnswers}/{totalQuestions}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">Time Taken</h3>
            <p className="text-2xl font-bold text-gray-900">
              {(() => {
                const timeDiff = attempt.timefinish - attempt.timestart;
                if (timeDiff <= 0 || !attempt.timefinish || !attempt.timestart) {
                  return 'N/A';
                }
                const minutes = Math.round(timeDiff / 60);
                return minutes > 0 ? `${minutes}m` : '< 1m';
              })()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizSummaryCards;
