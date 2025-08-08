import React, { useState } from 'react';
import type { QuizAnswers } from '../types/quiz';
import WelcomeSection from '../components/career/WelcomeSection';
import QuizSection from '../components/career/QuizSection';
import ResultsSection from '../components/career/ResultsSection';
import RoadmapSection from '../components/career/RoadmapSection';

const Index: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({
    interests: [],
    skills: [],
    subjects: [],
    workStyle: [],
    values: [],
    concerns: [],
    personalityTraits: [],
  });
  const [selectedCareer, setSelectedCareer] = useState<string>("");

  const handleAnswerChange = (
    category: keyof QuizAnswers,
    selected: string[]
  ) => {
    setAnswers(prev => ({ ...prev, [category]: selected }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-200 via-pink-200 to-yellow-100 p-6">
      {currentStep === 0 && (
        <WelcomeSection onStart={() => setCurrentStep(1)} />
      )}

      {currentStep === 1 && (
        <QuizSection
          answers={answers}
          onAnswerChange={handleAnswerChange}
          onComplete={() => setCurrentStep(2)}
        />
      )}

      {currentStep === 2 && (
        <ResultsSection
          answers={answers}
          onNextStep={(career) => {
            setSelectedCareer(career);
            setCurrentStep(3);
          }}
        />
      )}

      {currentStep === 3 && (
        <RoadmapSection
          career={selectedCareer}
          onBack={() => setCurrentStep(2)}
          onStartOver={() => {
            setAnswers({
              interests: [],
              skills: [],
              subjects: [],
              workStyle: [],
              values: [],
              concerns: [],
              personalityTraits: [],
            });
            setSelectedCareer("");
            setCurrentStep(0);
          }}
        />
      )}
    </div>
  );
};

export default Index;
