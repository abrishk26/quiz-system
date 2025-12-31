// types/quiz.types.ts
export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'single' | 'multiple' | 'true-false';
  options: QuizOption[];
  correctAnswers: string[];
  explanation: string;
  points: number;
}

export interface QuizData {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  passingScore: number;
}