import React from 'react';
import { FaCommentDots } from 'react-icons/fa';

const CourseQuestions: React.FC = () => {
  return (
    <div className="p-4  mx-auto">
      <h2 className="text-2xl font-semibold mb-4">All questions in this course:</h2>

      <div className="flex items-start justify-between bg-white  p-4 rounded-md ">
        {/* Avatar + Question */}
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-[#0F2454] text-white flex items-center justify-center font-bold text-sm">
            SM
          </div>

          {/* Question & Answer */}
          <div className='w-[90%]'>
            <p className="font-semibold mb-1">
              What is the primary ethical responsibility of a CFA charterholder?
            </p>
            <p className="text-sm text-gray-700 leading-snug">
              To act with integrity, competence, diligence, and in an ethical manner that upholds
              the reputation of the profession and places clients&apos; interests above their own.
            </p>
          </div>
        </div>

        {/* Comments Icon + Count */}
        <div className="flex items-center gap-1 text-gray-600 text-sm">
          <span>1</span>
          <FaCommentDots className="text-lg" />
        </div>
      </div>
    </div>
  );
};

export default CourseQuestions;
