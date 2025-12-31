// App.tsx
import { quizData } from './data/quizData';
import { useQuiz } from './hooks/useQuiz';
import QuizContainer from './components/QuizContainer';
import ResultDashboard from './components/ResultDashboard';

function App() {
  const quiz = useQuiz(quizData);

  if (!quiz.currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading quiz...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {quiz.quizStatus === 'active' ? (
        <QuizContainer
          currentQuestion={quiz.currentQuestion}
          currentQuestionIndex={quiz.currentQuestionIndex}
          totalQuestions={quiz.totalQuestions}
          isLastQuestion={quiz.isLastQuestion}
          hasTimer={true}
          userAnswers={quiz.userAnswers}
          onAnswerSelect={quiz.handleAnswerSelection}
          onNext={quiz.goToNextQuestion}
          onPrevious={quiz.goToPreviousQuestion}
          onSubmit={quiz.submitQuiz}
        />
      ) : (
        <ResultDashboard
          score={quiz.score}
          total={quizData.questions.reduce((sum, q) => sum + q.points, 0)}
          questions={quizData.questions}
          userAnswers={quiz.userAnswers}
        />
      )}
    </div>
  );
}

export default App;