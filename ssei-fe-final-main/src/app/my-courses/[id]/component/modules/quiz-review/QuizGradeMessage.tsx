import React from 'react';

interface QuizGradeMessageProps {
  grade: number;
  maxGrade: number;
}

const QuizGradeMessage: React.FC<QuizGradeMessageProps> = ({ grade, maxGrade }) => {
  const getGradeMessage = (grade: number, maxGrade: number) => {
    const percentage = (grade / maxGrade) * 100;
    if (percentage >= 90) return 'Excellent work!';
    if (percentage >= 80) return 'Great job!';
    if (percentage >= 70) return 'Good effort!';
    if (percentage >= 60) return 'Not bad, keep practicing!';
    return 'Keep studying and try again!';
  };

  const safeGrade = grade || 0;

  return (
    <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 border border-gray-200">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {getGradeMessage(safeGrade, maxGrade)}
        </h3>
        <p className="text-gray-600">
          You scored {((safeGrade / maxGrade) * 100).toFixed(1)}% on this quiz.
          {safeGrade < maxGrade * 0.6 && " Consider reviewing the material and retaking the quiz."}
        </p>
      </div>
    </div>
  );
};

export default QuizGradeMessage;
