import React, { useEffect, useState } from 'react';
import { getQuizAttemptReview } from 'api/client/quiz';
import { QuizAttemptReview,  } from 'interfaces/quiz';
import Loader from 'app/components/loder';
import {
  QuizReviewHeader,
  QuizSummaryCards,
  QuizFeedback,
  QuizGradeMessage,
  QuizActionButtons,
  QuestionsReviewSection
} from './quiz-review/index';

interface QuizReviewProps {
  attemptId: number;
  attempt:any
  onRetakeQuiz?: () => void;
  // onBackToCourse?: () => void;
}

const QuizReview: React.FC<QuizReviewProps> = ({  attemptId, onRetakeQuiz,  }) => {
  const [reviewData, setReviewData] = useState<QuizAttemptReview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  console.log({reviewData,})

  useEffect(() => {
    const fetchReviewData = async () => {
      try {
        setLoading(true);
        const data = await getQuizAttemptReview(attemptId);
        setReviewData(data);
      } catch (err) {
        console.error('Error fetching quiz review:', err);
        setError('Failed to load quiz review data');
      } finally {
        setLoading(false);
      }
    };

    if (attemptId) {
      fetchReviewData();
    }
  }, [attemptId]);


  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center p-8 overflow-y-auto">
        <Loader />
      </div>
    );
  }

  if (error || !reviewData) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-8 overflow-y-auto">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <h2 className="text-xl font-bold">Error Loading Review</h2>
          <p>{error || 'Unable to load quiz review data'}</p>
        </div>
        {/* <button
          onClick={onBackToCourse}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Back to Course
        </button> */}
      </div>
    );
  }

  const totalQuestions = reviewData.questions?.length || 0;
  const correctAnswers = reviewData.questions?.filter(q => q.status?.toLowerCase() === 'correct').length || 0;
  const maxGrade = reviewData.questions?.reduce((sum, q) => sum + q.maxmark, 0) || 1;

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="w-full max-w-6xl mx-auto p-6 space-y-6">
          <QuizReviewHeader 
            attempt={reviewData.attempt} 
            grade={reviewData.grade} 
            maxGrade={maxGrade} 
          />

          <QuizSummaryCards 
            grade={reviewData.grade}
            maxGrade={maxGrade}
            correctAnswers={correctAnswers}
            totalQuestions={totalQuestions}
            attempt={reviewData.attempt}
          />

          <QuizFeedback feedback={reviewData.feedback} />

          <QuizGradeMessage 
            grade={reviewData.grade} 
            maxGrade={maxGrade} 
          />

          <QuestionsReviewSection questions={reviewData.questions} />

          <QuizActionButtons 
            onRetakeQuiz={onRetakeQuiz}
            // onBackToCourse={onBackToCourse}
          />
        </div>
      </div>
    </div>
  );
};

export default QuizReview;