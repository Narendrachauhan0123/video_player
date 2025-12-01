import React from 'react';

interface QuizActionButtonsProps {
  onRetakeQuiz?: () => void;
  // onBackToCourse?: () => void;
}

const QuizActionButtons: React.FC<QuizActionButtonsProps> = ({ onRetakeQuiz }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      {onRetakeQuiz && (
        <button
          onClick={onRetakeQuiz}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Retake Quiz
        </button>
      )}
      
      {/* {onBackToCourse && (
        <button
          onClick={onBackToCourse}
          className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Course
        </button>
      )} */}
    </div>
  );
};

export default QuizActionButtons;
