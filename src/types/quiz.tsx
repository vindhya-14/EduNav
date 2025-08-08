// src/types/quiz.ts

export type QuizCategory =
  | "interests"
  | "skills"
  | "subjects"
  | "workStyle"
  | "values"
  | "concerns"
  | "personalityTraits";

export type QuizAnswers = {
  [key in QuizCategory]?: string[];
};

export interface QuizSectionProps {
  category: QuizCategory;
  options: string[];
  answers: QuizAnswers;
  onAnswerChange: (category: QuizCategory, selected: string[]) => void;
  onNextStep: () => void;
}
