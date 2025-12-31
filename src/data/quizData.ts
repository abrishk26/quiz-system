// data/quizData.ts
import type { QuizData } from '../types/quiz.types';

export const quizData: QuizData = {
  id: 'micro-assessment-001',
  title: 'React Fundamentals Quiz',
  description: 'Test your knowledge of React basics',
  passingScore: 70,
  questions: [
    {
      id: 'q1',
      question: 'What is the purpose of useState hook in React?',
      type: 'single',
      points: 1,
      options: [
        { id: 'opt1', text: 'To manage component state' },
        { id: 'opt2', text: 'To create side effects' },
        { id: 'opt3', text: 'To optimize performance' },
        { id: 'opt4', text: 'To handle routing' },
      ],
      correctAnswers: ['opt1'],
      explanation: 'useState is a Hook that lets you add React state to function components.',
    },
    {
      id: 'q2',
      question: 'Which of these are valid React lifecycle methods?',
      type: 'multiple',
      points: 2,
      options: [
        { id: 'opt5', text: 'componentDidMount' },
        { id: 'opt6', text: 'componentWillUpdate' },
        { id: 'opt7', text: 'render' },
        { id: 'opt8', text: 'componentDidUpdate' },
      ],
      correctAnswers: ['opt5', 'opt7', 'opt8'],
      explanation: 'componentDidMount, render, and componentDidUpdate are React lifecycle methods. componentWillUpdate is deprecated.',
    },
    {
      id: 'q3',
      question: 'JSX stands for JavaScript XML.',
      type: 'true-false',
      points: 1,
      options: [
        { id: 'opt9', text: 'True' },
        { id: 'opt10', text: 'False' },
      ],
      correctAnswers: ['opt9'],
      explanation: 'JSX stands for JavaScript XML, which allows writing HTML-like syntax in JavaScript.',
    },
  ],
};