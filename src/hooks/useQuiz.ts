// hooks/useQuiz.ts
import { useState } from 'react';
import type { QuizData, QuizQuestion } from '../types/quiz.types';

export const useQuiz = (quizData: QuizData) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string[]>>({});
  const [quizStatus, setQuizStatus] = useState<'active' | 'submitted'>('active');
  const [score, setScore] = useState(0);
  const [isLastQuestion, setIsLastQuestion] = useState(false);

  const currentQuestion: QuizQuestion | undefined = quizData?.questions[currentQuestionIndex];
  const totalQuestions = quizData?.questions.length || 0;

  // Helper function
  const arraysEqual = (a: string[], b: string[]): boolean => {
    if (a.length !== b.length) return false;
    const sortedA = [...a].sort();
    const sortedB = [...b].sort();
    return sortedA.every((val, index) => val === sortedB[index]);
  };

  const handleAnswerSelection = (questionId: string, answerIds: string[]) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: answerIds,
    }));
  };

  const goToNextQuestion = () => {
    if (currentQuestionIndex === totalQuestions - 1) {
      setIsLastQuestion(true)
    } 

    setCurrentQuestionIndex((prev) => {
      const next = prev + 1;
      return next < totalQuestions ? next : prev;
    });
  };

  const goToPreviousQuestion = () => {
    setCurrentQuestionIndex((prev) => Math.max(0, prev - 1));
  };

  const submitQuiz = () => {
    if (!quizData) return;

    let totalScore = 0;

    quizData.questions.forEach((question) => {
      const userAnswer = userAnswers[question.id] || [];
      if (arraysEqual(userAnswer, question.correctAnswers)) {
        totalScore += question.points;
      }
    });

    setScore(totalScore);
    setQuizStatus('submitted');
  };

  return {
    currentQuestionIndex,
    currentQuestion,
    isLastQuestion,
    userAnswers,
    quizStatus,
    score,
    totalQuestions,
    handleAnswerSelection,
    goToNextQuestion,
    goToPreviousQuestion,
    submitQuiz,
  };
};