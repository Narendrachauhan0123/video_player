import React from 'react';
import { IQuestion } from 'interfaces/quiz';
import QuestionReview from './QuestionReview';

interface QuestionsReviewSectionProps {
  questions?: IQuestion[];
}

const QuestionsReviewSection: React.FC<QuestionsReviewSectionProps> = ({ questions }) => {
  const totalQuestions = questions?.length || 0;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Question Review</h2>
      <div className="space-y-4">
        {questions?.map((question, index) => (
          <QuestionReview
            key={question.slot}
            question={question}
            questionNumber={index + 1}
            totalQuestions={totalQuestions}
          />
        ))}
      </div>
    </div>
  );
};

export default QuestionsReviewSection;
