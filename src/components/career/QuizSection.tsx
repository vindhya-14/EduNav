import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Progress } from "../ui/progress";
import { ChevronLeft, ChevronRight, Heart, AlertCircle, CheckCircle2 } from 'lucide-react';


import type { QuizAnswers } from '../../types/quiz';

interface QuizSectionProps {
  answers: QuizAnswers;
  onAnswerChange: (questionId: keyof QuizAnswers, selected: string[]) => void;
  onComplete: () => void;
}

interface QuizQuestion {
  id: keyof QuizAnswers;
  title: string;
  subtitle: string;
  encouragement: string;
  options: { value: string; label: string; emoji: string }[];
  multiSelect: boolean;
  minSelections?: number;
}

const questions: QuizQuestion[] = [
  {
    id: 'interests',
    title: "What Makes Your Heart Glow?",
    subtitle: "Choose activities that genuinely excite you - even if you've never tried them professionally!",
    encouragement: "Think about times when you lose track of time because you're so engaged. What were you doing?",
    multiSelect: true,
    minSelections: 3,
    options: [
      { value: 'helping-people', label: 'Helping people solve problems', emoji: '🤝' },
      { value: 'creating-art', label: 'Creating art, music, or stories', emoji: '🎨' },
      { value: 'building-things', label: 'Building or fixing things', emoji: '🔧' },
      { value: 'analyzing-data', label: 'Analyzing data and patterns', emoji: '📊' },
      { value: 'leading-teams', label: 'Leading teams and projects', emoji: '👥' },
      { value: 'teaching-others', label: 'Teaching or mentoring others', emoji: '📚' },
      { value: 'outdoor-activities', label: 'Working outdoors or with nature', emoji: '🌳' },
      { value: 'technology', label: 'Working with cutting-edge technology', emoji: '💻' },
      { value: 'business-strategy', label: 'Planning business strategies', emoji: '📈' },
      { value: 'health-wellness', label: 'Promoting health and wellness', emoji: '🏥' }
    ]
  },
  {
    id: 'skills',
    title: "What Are Your Natural Superpowers?",
    subtitle: "Select skills that come easily to you - things others often ask for your help with!",
    encouragement: "Don't be modest! What do friends and family always turn to you for?",
    multiSelect: true,
    minSelections: 3,
    options: [
      { value: 'communication', label: 'Explaining things clearly', emoji: '💬' },
      { value: 'creativity', label: 'Coming up with creative ideas', emoji: '🌟' },
      { value: 'problem-solving', label: 'Solving complex problems', emoji: '🧩' },
      { value: 'organization', label: 'Organizing and planning', emoji: '📋' },
      { value: 'empathy', label: "Understanding others' feelings", emoji: '❤️' },
      { value: 'technical-skills', label: 'Learning technical skills quickly', emoji: '⚡' },
      { value: 'attention-detail', label: 'Noticing important details', emoji: '🔍' },
      { value: 'leadership', label: 'Motivating and inspiring others', emoji: '🎯' },
      { value: 'research', label: 'Researching and gathering information', emoji: '🔬' },
      { value: 'adaptability', label: 'Adapting to new situations', emoji: '🌊' }
    ]
  },
  {
    id: 'subjects',
    title: "Which School Subjects Light You Up?",
    subtitle: "Think beyond just grades - which subjects genuinely fascinate you?",
    encouragement: "Even if you struggled with a subject, did any topics within it spark your curiosity?",
    multiSelect: true,
    minSelections: 2,
    options: [
      { value: 'mathematics', label: 'Mathematics & Statistics', emoji: '🔢' },
      { value: 'science', label: 'Science (Biology, Chemistry, Physics)', emoji: '🧪' },
      { value: 'english', label: 'English & Literature', emoji: '📖' },
      { value: 'history', label: 'History & Social Studies', emoji: '🏛️' },
      { value: 'arts', label: 'Arts & Design', emoji: '🎭' },
      { value: 'languages', label: 'Foreign Languages', emoji: '🗣️' },
      { value: 'computer-science', label: 'Computer Science & Programming', emoji: '💻' },
      { value: 'business', label: 'Business & Economics', emoji: '💼' },
      { value: 'psychology', label: 'Psychology & Human Behavior', emoji: '🧠' },
      { value: 'physical-education', label: 'Physical Education & Sports', emoji: '⚽' }
    ]
  },
  {
    id: 'workStyle',
    title: "How Do You Love to Work?",
    subtitle: "Think about group projects or activities - what role do you naturally take?",
    encouragement: "There's no right answer here - introverts and extroverts both make amazing contributions!",
    multiSelect: true,
    options: [
      { value: 'collaborative', label: 'Working closely with a team', emoji: '👫' },
      { value: 'independent', label: 'Working independently on projects', emoji: '🏠' },
      { value: 'flexible-schedule', label: 'Having a flexible schedule', emoji: '⏰' },
      { value: 'structured', label: 'Following clear structure and routines', emoji: '📅' },
      { value: 'travel', label: 'Traveling or changing locations', emoji: '✈️' },
      { value: 'office-environment', label: 'Working in a traditional office', emoji: '🏢' },
      { value: 'hands-on', label: 'Hands-on, practical work', emoji: '🔨' },
      { value: 'presentation', label: 'Presenting ideas to others', emoji: '🎤' }
    ]
  },
  {
    id: 'values',
    title: "What Matters Most to You?",
    subtitle: "When you imagine your future career, what would make you feel most proud and fulfilled?",
    encouragement: "Your values are your compass - they'll guide you to work that feels meaningful!",
    multiSelect: true,
    minSelections: 3,
    options: [
      { value: 'helping-others', label: 'Making a positive impact on others', emoji: '🌍' },
      { value: 'creativity', label: 'Having creative freedom and expression', emoji: '🎨' },
      { value: 'stability', label: 'Having job security and stability', emoji: '🏡' },
      { value: 'growth', label: 'Continuous learning and growth', emoji: '📈' },
      { value: 'work-life-balance', label: 'Good work-life balance', emoji: '⚖️' },
      { value: 'recognition', label: 'Being recognized for achievements', emoji: '🏆' },
      { value: 'innovation', label: 'Being at the forefront of innovation', emoji: '🚀' },
      { value: 'financial-success', label: 'Financial security and success', emoji: '💰' },
      { value: 'autonomy', label: 'Independence and autonomy', emoji: '🦅' },
      { value: 'social-impact', label: 'Contributing to social causes', emoji: '🤝' }
    ]
  },
  {
    id: 'concerns',
    title: "What Worries You About Your Future?",
    subtitle: "It's totally normal to have concerns - sharing them helps me guide you better!",
    encouragement: "Remember, every concern you have is valid and something we can address together!",
    multiSelect: true,
    options: [
      { value: 'wrong-choice', label: 'Making the wrong career choice', emoji: '😰' },
      { value: 'not-smart-enough', label: 'Not being smart enough for certain fields', emoji: '🤔' },
      { value: 'job-market', label: 'Not finding jobs in my chosen field', emoji: '📉' },
      { value: 'financial-pressure', label: 'Financial pressure from education costs', emoji: '💸' },
      { value: 'parents-expectations', label: "Meeting my parents' expectations", emoji: '👨‍👩‍👧‍👦' },
      { value: 'competition', label: 'Too much competition in good careers', emoji: '🏁' },
      { value: 'changing-interests', label: 'My interests might change over time', emoji: '🔄' },
      { value: 'work-life-balance', label: 'Not having enough time for personal life', emoji: '⏳' }
    ]
  },
  {
    id: 'personalityTraits',
    title: "How Would Your Best Friend Describe You?",
    subtitle: "Pick traits that really resonate with who you are at your core!",
    encouragement: "Celebrate these qualities - they're what will make you shine in the right career!",
    multiSelect: true,
    minSelections: 4,
    options: [
      { value: 'curious', label: 'Curious and always asking questions', emoji: '❓' },
      { value: 'patient', label: 'Patient and calm under pressure', emoji: '😌' },
      { value: 'energetic', label: 'Energetic and enthusiastic', emoji: '⚡' },
      { value: 'analytical', label: 'Logical and analytical', emoji: '🧮' },
      { value: 'compassionate', label: 'Caring and compassionate', emoji: '💝' },
      { value: 'determined', label: 'Determined and persistent', emoji: '💪' },
      { value: 'creative', label: 'Imaginative and creative', emoji: '🌈' },
      { value: 'practical', label: 'Practical and down-to-earth', emoji: '🔧' },
      { value: 'social', label: 'Outgoing and social', emoji: '🎉' },
      { value: 'detail-oriented', label: 'Detail-oriented and precise', emoji: '🔍' }
    ]
  }
];

const QuizSection: React.FC<QuizSectionProps> = ({ 
  answers, 
  onAnswerChange, 
  onComplete 
}) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [touched, setTouched] = useState(false);

  const currentQuestionObj = questions[currentQuestion];
  const currentAnswers = answers[currentQuestionObj.id] as string[];

  const canProceed = currentQuestionObj.minSelections
    ? currentAnswers.length >= currentQuestionObj.minSelections
    : currentAnswers.length > 0;

  const handleAnswerChange = (questionId: keyof QuizAnswers, value: string, checked: boolean) => {
    setTouched(true);
    const currentAnswers = answers[questionId] as string[];
    const newAnswers = checked
      ? [...currentAnswers, value]
      : currentAnswers.filter(answer => answer !== value);
    
    onAnswerChange(questionId, newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTouched(false);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) setCurrentQuestion(currentQuestion - 1);
    setTouched(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  // Selection state feedback message
  let selectionMessage = '';
  let selectionVariant: 'success' | 'error' | 'info' = 'info';
  if (currentQuestionObj.minSelections) {
    if (touched && currentAnswers.length < currentQuestionObj.minSelections) {
      selectionMessage = `Please select at least ${currentQuestionObj.minSelections} options.`;
      selectionVariant = 'error';
    } else if (currentAnswers.length >= currentQuestionObj.minSelections) {
      selectionMessage = `You're good to go!`;
      selectionVariant = 'success';
    } else {
      selectionMessage = `Select at least ${currentQuestionObj.minSelections} to proceed.`;
      selectionVariant = 'info';
    }
  }

  // Selection Feedback UI
  const renderSelectionFeedback = () => {
    if (!currentQuestionObj.minSelections) return null;
    return (
      <div className="flex justify-center mb-2">
        <div className="
          flex items-center gap-2 px-4 py-2 rounded-lg
          text-sm font-medium
          transition-all
          " 
          style={{
            background:
              selectionVariant === 'success'
                ? 'rgba(16,185,129,0.1)'
                : selectionVariant === 'error'
                ? 'rgba(244,63,94,0.1)'
                : 'rgba(59,130,246,0.08)',
            color:
              selectionVariant === 'success'
                ? '#15803d'
                : selectionVariant === 'error'
                ? '#b91c1c'
                : '#1d4ed8'
          }}
        >
          {selectionVariant === 'success' && <CheckCircle2 className="w-4 h-4 text-green-500" />}
          {selectionVariant === 'error' && <AlertCircle className="w-4 h-4 text-red-500" />}
          {selectionVariant === 'info' && <AlertCircle className="w-4 h-4 text-blue-500" />}
          {selectionMessage}
          <span className="ml-2 text-xs text-slate-700 opacity-70">
            ({currentAnswers.length} selected)
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-3xl mx-auto px-2 sm:px-0 transition-all">
      {/* Progress Bar Card */}
      <Card className="mb-6 shadow-lg border-2 border-purple-100 rounded-xl bg-white/90">
        <CardContent className="pt-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs sm:text-sm font-medium text-purple-700 tracking-wide">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-xs sm:text-sm font-bold text-purple-700 tracking-wide">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <Progress value={progress} className="h-2 rounded bg-purple-100" />
        </CardContent>
      </Card>

      {/* Question Card */}
      <Card className="shadow-xl border-2 border-purple-100 rounded-2xl bg-white/98 animate-fadein">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-t-2xl pb-6">
          <CardTitle className="text-2xl font-bold text-center leading-tight">{currentQuestionObj.title}</CardTitle>
          <p className="text-center text-lg font-medium opacity-90 mt-2">{currentQuestionObj.subtitle}</p>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          {/* Encouragement Callout */}
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-2 flex items-start rounded-lg shadow-sm">
            <Heart className="h-5 w-5 text-blue-500 mt-0.5 mr-2" />
            <p className="text-blue-700 italic text-base">{currentQuestionObj.encouragement}</p>
          </div>

          {/* Option Grid */}
          <div className="grid md:grid-cols-2 gap-4 mb-2 animate-in fade-in">
            {currentQuestionObj.options.map((option) => (
              <div
  key={option.value}
  className={`
    flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer
    transition-all duration-150
    shadow-sm
    ${
      currentAnswers.includes(option.value)
        ? "bg-purple-50 border-purple-500"
        : "border-slate-200 hover:bg-purple-50 hover:border-purple-300"
    }
  `}
  onClick={() =>
    handleAnswerChange(currentQuestionObj.id, option.value, !currentAnswers.includes(option.value))
  }
  onKeyDown={(e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      handleAnswerChange(currentQuestionObj.id, option.value, !currentAnswers.includes(option.value));
    }
  }}
  tabIndex={0}
  role="checkbox"
  aria-checked={currentAnswers.includes(option.value)}
>
  <Checkbox
    checked={currentAnswers.includes(option.value)}
    onCheckedChange={(checked) =>
      handleAnswerChange(currentQuestionObj.id, option.value, checked as boolean)
    }
    className="data-[state=checked]:bg-purple-500 data-[state=checked]:border-purple-500 pointer-events-none"
  />
  <span className="flex items-center gap-2 text-base sm:text-sm font-medium leading-none select-none flex-1">
    <span className="text-2xl">{option.emoji}</span>
    {option.label}
  </span>
</div>

            ))}
          </div>

          {/* Selection Info and Feedback */}
          {renderSelectionFeedback()}

          {/* Navigation */}
          <div className="flex justify-between items-center pt-4">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentQuestion === 0}
              className="flex items-center space-x-2 border-gray-300 bg-white"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </Button>
            <Button
              onClick={handleNext}
              disabled={!canProceed}
              className="
                bg-gradient-to-r from-purple-500 to-pink-500
                hover:from-purple-600 hover:to-pink-600
                text-white flex items-center space-x-2 font-bold shadow-lg
                disabled:opacity-60 disabled:cursor-default
              "
              aria-disabled={!canProceed}
            >
              <span>
                {currentQuestion === questions.length - 1 ? 'Complete Quiz!' : 'Next Question'}
              </span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuizSection;
