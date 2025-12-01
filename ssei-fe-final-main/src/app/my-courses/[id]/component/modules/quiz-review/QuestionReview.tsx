import React, { useState } from 'react';
import { IQuestion } from 'interfaces/quiz';

interface QuestionReviewProps {
  question: IQuestion;
  questionNumber: number;
  totalQuestions: number;
}

const QuestionReview: React.FC<QuestionReviewProps> = ({ question, questionNumber, totalQuestions }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getQuestionStatus = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'correct':
        return { label: 'Correct', color: 'text-green-600 bg-green-100', icon: '✓' };
      case 'incorrect':
        return { label: 'Incorrect', color: 'text-red-600 bg-red-100', icon: '✗' };
      case 'partiallycorrect':
        return { label: 'Partially Correct', color: 'text-yellow-600 bg-yellow-100', icon: '~' };
      default:
        return { label: 'Not Graded', color: 'text-gray-600 bg-gray-100', icon: '?' };
    }
  };

  const status = getQuestionStatus(question.status);

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div
        className="p-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                {questionNumber}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900 truncate">
                Question {questionNumber} of {totalQuestions}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                <div
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 2,      // number of lines to show
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                  dangerouslySetInnerHTML={{ __html: question.html }}
                ></div>
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
              <span className="mr-1">{status.icon}</span>
              {status.label}
            </span>
            <div className="text-sm text-gray-500">
              {question.maxmark} pts
            </div>
            <div className="transform transition-transform duration-200">
              <svg
                className={`w-5 h-5 text-gray-400 ${isExpanded ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2">Question Details</h4>
              <div
                className="prose prose-sm max-w-none max-h-96 overflow-y-auto"
                dangerouslySetInnerHTML={{ __html: question.html }}
              />
            </div>

            {question.flagged && (
              <div className="flex items-center text-yellow-600">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">This question was flagged for review</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionReview;
