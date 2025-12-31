# Quiz Data Structure Explanation

This quiz data is a TypeScript object that follows the `QuizData` type. It is designed to describe a complete quiz, including its metadata and all questions with answers and explanations.

---

## Top-Level Structure

The quiz is represented as a single object with the following fields:

- **id** (`string`)  
  A unique identifier for the quiz.

- **title** (`string`)  
  The name of the quiz displayed to users.

- **description** (`string`)  
  A short explanation of what the quiz is about.

- **passingScore** (`number`)  
  The minimum percentage score required to pass the quiz.

- **questions** (`array`)  
  A list of question objects that make up the quiz.

---

## Question Object Structure

Each item in the `questions` array represents a single question and contains:

- **id** (`string`)  
  A unique identifier for the question.

- **question** (`string`)  
  The actual question text shown to the user.

- **type** (`'single' | 'multiple' | 'true-false'`)  
  Defines how the question should be answered:
  - `single`: only one option is correct
  - `multiple`: multiple options may be correct
  - `true-false`: a binary choice

- **points** (`number`)  
  The score awarded for answering the question correctly.

- **options** (`array`)  
  A list of possible answers the user can choose from.

- **correctAnswers** (`array of string IDs`)  
  Contains the IDs of the correct option(s).  
  - One ID for `single` and `true-false`
  - Multiple IDs for `multiple`

- **explanation** (`string`)  
  A brief explanation shown after answering, describing why the answer is correct.

---

## Option Object Structure

Each option inside the `options` array has:

- **id** (`string`)  
  A unique identifier for the option.

- **text** (`string`)  
  The label displayed to the user.

---

## How It Fits Together

- The quiz metadata defines **what the quiz is**.
- Each question defines **how it should be answered** and **how it is scored**.
- Options define **what the user can select**.
- `correctAnswers` and `explanation` enable **automatic grading and feedback**.

This structure makes the quiz easy to render dynamically, validate answers, and calculate scores in a React application.
