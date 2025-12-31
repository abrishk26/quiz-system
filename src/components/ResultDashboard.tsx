// components/ResultDashboard.tsx
import {
  CheckCircleIcon,
  XCircleIcon,
  LightBulbIcon,
  QuestionMarkCircleIcon,
} from '@heroicons/react/24/outline';
import type { QuizQuestion } from '../types/quiz.types';

interface ResultDashboardProps {
  score: number;
  total: number;
  questions: QuizQuestion[];
  userAnswers: Record<string, string[]>;
}

const ResultDashboard: React.FC<ResultDashboardProps> = ({
  score,
  total,
  questions,
  userAnswers,
}) => {
  // Helper function INSIDE component
  const arraysEqual = (a: string[], b: string[]): boolean => {
    if (a.length !== b.length) return false;
    const sortedA = [...a].sort();
    const sortedB = [...b].sort();
    return sortedA.every((val, index) => val === sortedB[index]);
  };

  const percentage = Math.round((score / total) * 100);
  const passed = percentage >= 70;

  const correctCount = questions.filter((q) =>
    arraysEqual(userAnswers[q.id] || [], q.correctAnswers)
  ).length;

  const incorrectCount = questions.length - correctCount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Result Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Quiz Results</h1>

          {/* Score Circle */}
          <div className="relative w-48 h-48 mx-auto mb-6">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="8"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke={passed ? '#10b981' : '#ef4444'}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${percentage * 2.83} 283`}
                transform="rotate(-90 50 50)"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-gray-900">
                {score}/{total}
              </span>
              <span className="text-lg text-gray-600">{percentage}%</span>
              <span
                className={`mt-2 px-3 py-1 rounded-full text-sm font-medium ${
                  passed
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {passed ? 'Passed' : 'Not Passed'}
              </span>
            </div>
          </div>

          {/* Result Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-green-50 rounded-xl">
              <div className="text-2xl font-bold text-green-700">{correctCount}</div>
              <div className="text-green-600 font-medium">Correct</div>
              <div className="flex items-center justify-center mt-2 text-green-700">
                <CheckCircleIcon className="w-5 h-5" />
              </div>
            </div>

            <div className="p-4 bg-red-50 rounded-xl">
              <div className="text-2xl font-bold text-red-700">{incorrectCount}</div>
              <div className="text-red-600 font-medium">Incorrect</div>
              <div className="flex items-center justify-center mt-2 text-red-700">
                <XCircleIcon className="w-5 h-5" />
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-xl">
              <div className="text-2xl font-bold text-blue-700">
                {questions.length}
              </div>
              <div className="text-blue-600 font-medium">Total Questions</div>
              <div className="flex items-center justify-center mt-2 text-blue-700">
                <QuestionMarkCircleIcon className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-4">
          {questions.map((question, index) => {
            const userAnswer = userAnswers[question.id] || [];
            const isCorrect = arraysEqual(userAnswer, question.correctAnswers);

            return (
              <div
                key={question.id}
                className={`bg-white rounded-xl shadow-md border-l-4 ${
                  isCorrect ? 'border-green-500' : 'border-red-500'
                } p-6`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                        isCorrect
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {isCorrect ? '✓' : '✗'}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      Question {index + 1}
                    </h3>
                  </div>
                  <span className="text-sm text-gray-500">
                    {question.points} point{question.points !== 1 ? 's' : ''}
                  </span>
                </div>

                <p className="text-gray-700 mb-4">{question.question}</p>

                {/* User's Answer */}
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-600 mb-2">
                    Your Answer:
                  </div>
                  <div
                    className={`inline-flex items-center px-4 py-2 rounded-lg ${
                      isCorrect
                        ? 'bg-green-50 text-green-800 border border-green-200'
                        : 'bg-red-50 text-red-800 border border-red-200'
                    }`}
                  >
                    {userAnswer.length > 0
                      ? userAnswer
                          .map((id) => {
                            const option = question.options.find((o) => o.id === id);
                            return option?.text || '';
                          })
                          .filter(Boolean)
                          .join(', ')
                      : 'No answer provided'}
                  </div>
                </div>

                {/* Explanation */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center text-gray-700 font-medium mb-2">
                    <LightBulbIcon className="w-5 h-5 mr-2 text-yellow-500" />
                    Explanation:
                  </div>
                  <p className="text-gray-600">{question.explanation}</p>

                  {/* Correct Answer Highlight */}
                  {!isCorrect && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="text-sm font-medium text-gray-700 mb-1">
                        Correct Answer:
                      </div>
                      <div className="inline-flex items-center px-4 py-2 bg-green-50 text-green-800 rounded-lg border border-green-200">
                        {question.correctAnswers
                          .map((id) => {
                            const option = question.options.find((o) => o.id === id);
                            return option?.text;
                          })
                          .join(', ')}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default ResultDashboard;