// components/QuizContainer.tsx
import { ClockIcon } from "@heroicons/react/24/outline";
import type { QuizQuestion } from "../types/quiz.types";
import ProgressBar from "./ProgressBar";
import Timer from "./Timer";
import QuestionCard from "./QuestionCard";

interface QuizContainerProps {
  currentQuestion: QuizQuestion;
  currentQuestionIndex: number;
  isLastQuestion: boolean;
  totalQuestions: number;
  hasTimer?: boolean;
  userAnswers: Record<string, string[]>;
  onAnswerSelect: (questionId: string, answerIds: string[]) => void;
  onNext: () => void;
  onPrevious: () => void;
  onSubmit: () => void;
}

const QuizContainer: React.FC<QuizContainerProps> = ({
  currentQuestion,
  currentQuestionIndex,
  isLastQuestion,
  totalQuestions,
  hasTimer = false,
  userAnswers,
  onAnswerSelect,
  onNext,
  onPrevious,
  onSubmit,
}) => {
  let answerSelected: boolean = userAnswers[currentQuestion.id] !== undefined
    ? (userAnswers[currentQuestion.id].length !== 0 ? true : false)
    : false;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8">
        {/* Focus Mode Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-gray-800">
              Micro-assessment
            </h1>
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
          </div>

          <ProgressBar current={ !isLastQuestion ? currentQuestionIndex : currentQuestionIndex + 1} total={totalQuestions} />

          {/* Optional Timer */}
          {hasTimer && (
            <div className="mt-4 flex items-center text-gray-600">
              <ClockIcon className="w-5 h-5 mr-2" />
              <Timer duration={600} />
            </div>
          )}
        </div>

        {/* Question Card */}
        <div>
          <QuestionCard
            question={currentQuestion}
            onAnswerSelect={onAnswerSelect}
            selectedAnswers={userAnswers[currentQuestion.id] || []}
          />
        </div>

        {/* Navigation */}
        <div className="mt-8 flex justify-between">
          <button
            onClick={onPrevious}
            disabled={currentQuestionIndex === 0}
            className={`px-6 py-3 rounded-lg font-medium ${
              currentQuestionIndex === 0
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
            }`}
          >
            Previous
          </button>

          {!isLastQuestion &&
            (
              <button
                onClick={onNext}
                disabled={!answerSelected}
                className={`px-6 py-3  rounded-lg font-medium ${
                  answerSelected
                    ? "bg-blue-600 text-white  hover:bg-blue-700 transition-colors"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                Next
              </button>
            )}

          {isLastQuestion &&
            (
              <button
                onClick={onSubmit}
                className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Submit Quiz
              </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default QuizContainer;
