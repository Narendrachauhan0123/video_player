import React from 'react';

interface QuizFeedbackProps {
  feedback?: string;
}

const QuizFeedback: React.FC<QuizFeedbackProps> = ({ feedback }) => {
  if (!feedback) return null;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Instructor Feedback</h2>
      <div className="prose max-w-none max-h-64 overflow-y-auto">
        <div dangerouslySetInnerHTML={{ __html: feedback }} />
      </div>
    </div>
  );
};

export default QuizFeedback;
