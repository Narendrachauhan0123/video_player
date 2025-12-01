import { IModule } from "interfaces/course";
import { IAttempt, IQuiz } from "interfaces/quiz";
import { useEffect, useState } from "react"
import { attemptQuiz, getAttemptData, processQuizAttempt, saveQuizAnswers } from "api/client/quiz";
import QuizReview from "./quiz-review";
import ShadowQuestion from "./show-questions";
import { useQueryString } from "utils/use-query";

interface IProps {
  module: IModule
}

interface IAnswer { name: string, value: string }
export default function QuizModule({ module }: IProps) {
  const [attempt, setAttempt] = useState<IAttempt>()
  const [quizData, setQuiz] = useState<IQuiz>({} as IQuiz)
  const [page, setPage] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [loading, setLoading] = useState(false)
  // const [quizComplete, setQuizComplete] = useState(false)
  // const [showReview, setShowReview] = useQueryString('isReview')
  const [reviewId,setReviewId]  = useQueryString<number>('reviewId')
  const [currentPageAnswers, setCurrentPageAnswers] = useState<IAnswer>({} as IAnswer)
  const [questionLoading, setQuestionLoading] = useState(true)
  const [totalAttempts,setTotalAttempts] = useState<IAttempt[]>([])

  async function startQuiz(instance: number) {
    const [total,attempt] = await attemptQuiz(instance)
    setTotalAttempts(total)
    setAttempt(attempt)
  }
  useEffect(() => {
    if(reviewId) return 
    startQuiz(module.instance)
  }, [module.instance,reviewId])


  useEffect(() => {
    if (!attempt?.id) return console.log("currently no attempt is in progress")
    async function setQuestion(id: number, page: number) {
      try {
        setQuestionLoading(true)
        const quiz = await getAttemptData(id, page)
        setQuiz(quiz)
      } catch (e) { console.log({ e }) }
      finally { setQuestionLoading(false) }
    }
    setQuestion(attempt.id, page)
  }, [attempt?.id, page])

  async function saveCurrentAnswers() {
    if (!attempt?.id || !currentPageAnswers.name) return;
    try {
      setLoading(true);
      const sequencecheck = quizData?.questions?.[0]?.sequencecheck;
      await saveQuizAnswers(attempt.id, currentPageAnswers, sequencecheck);
      // Clear current page answers
      setCurrentPageAnswers({} as IAnswer);
    } catch (error) {
      console.error('Error saving answers:', error);
    } finally {
      setLoading(false);
    }
  }

  async function goToNextPage() {
    await saveCurrentAnswers();
    if (quizData.nextpage === -1) {
      return await finishQuiz();
    }
    setPage(prev => prev + 1);
  }

  async function goToPreviousPage() {
    await saveCurrentAnswers();
    setPage(prev => Math.max(0, prev - 1));
  }

  async function finishQuiz() {
    if (!attempt?.id) return;
    try {
      setLoading(true);
      await saveCurrentAnswers();
      const result = await processQuizAttempt(attempt.id, answers);
      setReviewId(attempt.id)
      console.log('Quiz completed:', result);
    } catch (error) {
      console.error('Error finishing quiz:', error);
    } finally {
      setLoading(false);
    }
  }

  function handleEvent(e: any) {
    if (e.type != 'input') return
    setAnswers(a => ({ ...a, [e.target.name]: e.target.value }))
    setCurrentPageAnswers({ name: e.target.name, value: e.target.value })
  }
  function redirectToReview(){
    const last = totalAttempts.filter(item => item.state === "finished").at(-1)
    setReviewId(last?.id)
  }
  // if (loading) return <div className="w-full h-full m-5 justify-center align-middle" >
  //   <Loader />
  // </div>

  if (reviewId) {
    return (
      <QuizReview
        attempt={attempt}
        attemptId={reviewId}
        onRetakeQuiz={() => {
          setReviewId(null)
          setPage(0);
          setAnswers({});
          setCurrentPageAnswers({} as IAnswer);
          startQuiz(module.instance);
        }}
      />
    );
  }

  // if (!quizData.questions?.length) return <div className="w-full h-full m-5 justify-center align-middle" >
  //   <Loader />
  // </div>

  return <div>
    <div className="bg-blue-50 border-b border-blue-200 px-4 py-2">
      <div className="flex justify-between items-center text-sm text-blue-700">
        <span>Page {page + 1}</span>
        <button onClick={redirectToReview}>
          Review Last Attempt
        </button>
      </div>
    </div>

    <div className="p-4">
      <ShadowQuestion
        onEvent={handleEvent}
        loading={questionLoading}
        html={quizData.questions?.[0].html}
        cssUrl={'https://lms.autogpt.tools/theme/styles.php/moove/123456789/all'}
      />
    </div>

    <div className="flex flex-row justify-between items-center px-4 py-3 border-t border-gray-200 bg-gray-50">
      <AppButton
        title={"← Previous"}
        onClick={goToPreviousPage}
        disabled={page === 0 || loading}
      />

      <div className="flex gap-2">
        <AppButton
          title={quizData.nextpage === -1 ? "Finish Quiz" : "Next →"}
          onClick={goToNextPage}
          disabled={loading}
        />
      </div>
    </div>
  </div>
}


interface AppButtonProps {
  onClick: () => void;
  title: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

export function AppButton({ onClick, title, disabled = false, variant = "primary" }: AppButtonProps) {
  const baseClasses = "px-6 py-2 font-semibold rounded-sm shadow-md transition duration-300 flex items-center gap-2";

  const variantClasses: Record<string, string> = {
    primary: disabled
      ? "bg-gray-400 text-gray-200 cursor-not-allowed"
      : "bg-[#0f47ad] hover:bg-blue-700 text-white",
    secondary: disabled
      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
      : "bg-gray-500 hover:bg-gray-600 text-white"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {title}
    </button>
  );
}