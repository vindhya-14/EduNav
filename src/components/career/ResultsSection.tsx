import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import type { QuizAnswers } from '../../types/quiz';
import { Heart, Star, Palette, Code, Stethoscope, Briefcase, Wrench, GraduationCap } from "lucide-react";

interface ResultsSectionProps {
  answers: QuizAnswers;
  onNextStep: (career: any) => void; 
  onRetakeQuiz?: () => void; 
}

interface CareerMatch {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  matchPercentage: number;
  description: string;
  whyMatch: string[];
  realLifeStory: string;
  dailyLife: string;
  skills: string[];
  subjects: string[];
}

const ResultsSection: React.FC<ResultsSectionProps> = ({ answers, onNextStep, onRetakeQuiz }) => {
  
  const calculateCareerMatches = (answers: QuizAnswers): CareerMatch[] => {
    const careers: CareerMatch[] = [
      {
        name: "Software Developer/Engineer",
        icon: Code,
        matchPercentage: 0,
        description: "Create innovative software, apps, and digital solutions that millions of people use every day.",
        whyMatch: [],
        realLifeStory: "Meet Sarah, who started coding at 16 and now works at a tech startup creating apps that help small businesses. She says, 'Every day I solve puzzles and build things that actually help real people. Plus, I can work from anywhere!'",
        dailyLife: "Design software solutions, write and test code, collaborate with teams, solve technical problems, and continuously learn new technologies.",
        skills: ["problem-solving", "technical-skills", "attention-detail", "creativity"],
        subjects: ["computer-science", "mathematics"]
      },
      {
        name: "Healthcare Professional",
        icon: Stethoscope,
        matchPercentage: 0,
        description: "Make a direct impact on people's health and well-being through medicine, nursing, therapy, or health research.",
        whyMatch: [],
        realLifeStory: "Dr. James always wanted to help people feel better. As a pediatric nurse, he says, 'Seeing a child's smile after they recover makes every challenging day worth it. I'm literally part of healing and hope.'",
        dailyLife: "Diagnose and treat patients, provide compassionate care, work with medical teams, stay updated on medical advances, and make life-changing decisions.",
        skills: ["empathy", "problem-solving", "attention-detail", "communication"],
        subjects: ["science", "mathematics", "psychology"]
      },
      {
        name: "Creative Professional (Designer/Artist/Writer)",
        icon: Palette,
        matchPercentage: 0,
        description: "Express creativity through visual design, writing, multimedia, or artistic endeavors while solving creative challenges.",
        whyMatch: [],
        realLifeStory: "Maria discovered graphic design in college and now creates brand identities for companies. 'I get to combine my love for art with problem-solving. Every project is different, and I see my designs everywhere!'",
        dailyLife: "Brainstorm creative concepts, design visuals or write content, collaborate with clients, refine ideas based on feedback, and stay current with design trends.",
        skills: ["creativity", "communication", "attention-detail", "adaptability"],
        subjects: ["arts", "english", "computer-science"]
      },
      {
        name: "Business Leader/Entrepreneur",
        icon: Briefcase,
        matchPercentage: 0,
        description: "Lead organizations, start your own business, or drive strategic decisions that shape how companies operate and grow.",
        whyMatch: [],
        realLifeStory: "Alex started a small online business in college that's now a successful company with 50 employees. 'I love the challenge of building something from scratch and creating jobs for others. Every day brings new opportunities.'",
        dailyLife: "Develop business strategies, lead teams, make strategic decisions, analyze market trends, network with partners, and drive company growth.",
        skills: ["leadership", "communication", "problem-solving", "adaptability"],
        subjects: ["business", "mathematics", "english"]
      },
      {
        name: "Educator/Teacher",
        icon: GraduationCap,
        matchPercentage: 0,
        description: "Shape young minds, share knowledge, and inspire the next generation through teaching.",
        whyMatch: [],
        realLifeStory: "Ms. Rodriguez teaches high school chemistry and loves when students have 'aha moments.' 'There's nothing like seeing a student who thought they hated science suddenly get excited about a reaction.'",
        dailyLife: "Plan lessons, teach and mentor students, assess learning progress, and collaborate with parents and colleagues.",
        skills: ["communication", "empathy", "organization", "creativity"],
        subjects: ["english", "science", "mathematics", "history"]
      },
      {
        name: "Engineer (Various Fields)",
        icon: Wrench,
        matchPercentage: 0,
        description: "Design and build everything from bridges and buildings to robots and renewable energy systems.",
        whyMatch: [],
        realLifeStory: "Kevin is a mechanical engineer who designs prosthetic limbs. 'I combine my love for math and science to create devices that give people their mobility back.'",
        dailyLife: "Design solutions, create technical drawings, test prototypes, and work with multidisciplinary teams.",
        skills: ["problem-solving", "attention-detail", "technical-skills", "analytical"],
        subjects: ["mathematics", "science", "computer-science"]
      }
    ];

    return careers.map(career => {
      let score = 0;
      let maxScore = 0;

      career.skills.forEach(skill => {
        maxScore += 10;
        if (answers.skills?.includes(skill)) score += 10;
      });

      career.subjects.forEach(subject => {
        maxScore += 8;
        if (answers.subjects?.includes(subject)) score += 8;
      });

      maxScore += 30;
      if (career.name.includes('Software') && (answers.interests?.includes('technology') || answers.interests?.includes('building-things'))) score += 15;
      if (career.name.includes('Healthcare') && answers.interests?.includes('helping-people')) score += 15;
      if (career.name.includes('Creative') && answers.interests?.includes('creating-art')) score += 15;
      if (career.name.includes('Business') && (answers.interests?.includes('leading-teams') || answers.interests?.includes('business-strategy'))) score += 15;
      if (career.name.includes('Educator') && answers.interests?.includes('teaching-others')) score += 15;
      if (career.name.includes('Engineer') && answers.interests?.includes('building-things')) score += 15;

      maxScore += 20;
      if (answers.values?.includes('helping-others') && (career.name.includes('Healthcare') || career.name.includes('Educator'))) score += 10;
      if (answers.values?.includes('creativity') && career.name.includes('Creative')) score += 10;
      if (answers.values?.includes('innovation') && (career.name.includes('Software') || career.name.includes('Engineer'))) score += 10;

      const matchPercentage = Math.min(Math.round((score / maxScore) * 100), 95);

      const whyMatch: string[] = [];
      const matchedSkills = career.skills.filter(skill => answers.skills?.includes(skill));
      if (matchedSkills.length > 0) whyMatch.push(`Your natural ${matchedSkills.join(' and ')} abilities align perfectly`);

      const matchedSubjects = career.subjects.filter(subject => answers.subjects?.includes(subject));
      if (matchedSubjects.length > 0) whyMatch.push(`Your interest in ${matchedSubjects.join(' and ')} shows great potential`);

      if (answers.values?.includes('helping-others') && (career.name.includes('Healthcare') || career.name.includes('Educator'))) whyMatch.push('Your desire to help others matches this career perfectly');
      if (answers.values?.includes('creativity') && career.name.includes('Creative')) whyMatch.push('Your creative values align beautifully with this field');

      return { ...career, matchPercentage, whyMatch };
    }).sort((a, b) => b.matchPercentage - a.matchPercentage);
  };

  const careerMatches = calculateCareerMatches(answers);
  const topMatches = careerMatches.slice(0, 3);
  const bestCareer = topMatches[0];


  return (
    <div className="space-y-8">
      {/* Celebration Header */}
      <Card className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 text-white border-0 shadow-2xl">
        <CardContent className="text-center py-8">
          <div className="flex justify-center mb-4">
            <Star className="h-16 w-16 text-yellow-300 animate-pulse" />
          </div>
          <h2 className="text-3xl font-bold mb-4">🎉 Amazing Work! 🎉</h2>
          <p className="text-xl mb-4">
            You've taken such an important step in discovering your unique path!
          </p>
        </CardContent>
      </Card>

      {/* Top Career Matches */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
          Your Top Career Matches ✨
        </h3>
        
        {topMatches.map((career, index) => {
          const IconComponent = career.icon;
          return (
            <Card key={career.name} className={`border-2 shadow-lg hover:shadow-xl transition-all duration-300 ${
              index === 0 ? 'border-yellow-400 bg-gradient-to-r from-yellow-50 to-orange-50' : 
              index === 1 ? 'border-gray-400 bg-gradient-to-r from-gray-50 to-blue-50' :
              'border-orange-400 bg-gradient-to-r from-orange-50 to-red-50'
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-full ${
                      index === 0 ? 'bg-yellow-500' : 
                      index === 1 ? 'bg-gray-500' : 'bg-orange-500'
                    }`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-gray-800">{career.name}</CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant="secondary" className={`${
                          index === 0 ? 'bg-yellow-500 text-white' : 
                          index === 1 ? 'bg-gray-500 text-white' : 'bg-orange-500 text-white'
                        }`}>
                          {career.matchPercentage}% Match
                        </Badge>
                        {index === 0 && <Badge className="bg-yellow-500 text-white">🥇 Best Match</Badge>}
                        {index === 1 && <Badge className="bg-gray-500 text-white">🥈 Great Fit</Badge>}
                        {index === 2 && <Badge className="bg-orange-500 text-white">🥉 Strong Option</Badge>}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <p className="text-gray-700 text-lg leading-relaxed">{career.description}</p>
                
                <div className="bg-white p-4 rounded-lg border border-purple-200">
                  <h4 className="font-bold text-purple-700 mb-3 flex items-center">
                    <Heart className="h-5 w-5 mr-2" />
                    Why This Could Be Perfect For You:
                  </h4>
                  <ul className="space-y-2">
                    {career.whyMatch.map((reason, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-purple-500 mr-2">•</span>
                        <span className="text-gray-700">{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  onClick={() => onNextStep(career)}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-lg py-3"
                  size="lg"
                >
                  Explore This Path! 🚀
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Encouragement and Next Steps */}
      <Card className="bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-200">
        <CardContent className="text-center py-8">
          <Heart className="h-12 w-12 text-purple-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-purple-800 mb-4">
            Remember, You're Amazing! 💖
          </h3>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNextStep(bestCareer)}
              className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white"
            >
              Continue to Roadmap →
            </Button>
            {onRetakeQuiz && (
              <Button
                onClick={onRetakeQuiz}
                variant="outline"
                className="border-purple-500 text-purple-600 hover:bg-purple-50"
              >
                Retake Quiz 🔄
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResultsSection;
