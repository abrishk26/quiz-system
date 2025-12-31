// QuestionCard.tsx
// components/QuestionCard.tsx
import type { QuizQuestion } from '../types/quiz.types';

interface QuestionCardProps {
  question: QuizQuestion;
  onAnswerSelect: (questionId: string, answerIds: string[]) => void;
  selectedAnswers: string[];
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  onAnswerSelect,
  selectedAnswers = [],
}) => {
  const handleOptionClick = (optionId: string) => {
    let newSelection: string[];

    if (question.type === 'multiple') {
      // Toggle selection for multiple choice
      newSelection = selectedAnswers.includes(optionId)
        ? selectedAnswers.filter((id) => id !== optionId)
        : [...selectedAnswers, optionId];
    } else {
      // Single selection for radio/true-false
      newSelection = [optionId];
    }

    onAnswerSelect(question.id, newSelection);
  };

  return (
    <div className="space-y-6">
      {/* Question Text */}
      <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 leading-relaxed">
          {question.question}
        </h2>
        {question.points > 0 && (
          <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
            {question.points} point{question.points !== 1 ? 's' : ''}
          </div>
        )}
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option) => {
          const isSelected = selectedAnswers.includes(option.id);

          return (
            <button
              key={option.id}
              onClick={() => handleOptionClick(option.id)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              } active:scale-[0.98]`}
            >
              <div className="flex items-center">
                {/* Custom Radio/Checkbox */}
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${
                    isSelected
                      ? question.type === 'multiple'
                        ? 'bg-blue-500 border-blue-500'
                        : 'border-blue-500'
                      : 'border-gray-300'
                  }`}
                >
                  {isSelected && question.type === 'multiple' && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                  {isSelected && question.type === 'single' && (
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  )}
                </div>

                <span className="text-gray-800 font-medium">{option.text}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Question Type Indicator */}
      <div className="text-sm text-gray-500 italic">
        {question.type === 'multiple'
          ? 'Select all that apply'
          : 'Select one answer'}
      </div>
    </div>
  );
};

export default QuestionCard;