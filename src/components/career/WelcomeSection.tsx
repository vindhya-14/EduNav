import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Heart, Sparkles, Star, Compass, ChevronRight, BookOpen, Users, BarChart2, Smile } from "lucide-react";
import { motion } from "framer-motion";
import { Typewriter } from 'react-simple-typewriter';

interface WelcomeSectionProps {
  onStart: () => void;
}

const WelcomeSection: React.FC<WelcomeSectionProps> = ({ onStart }) => {
  const features = [
    {
      icon: <Compass className="h-12 w-12 text-blue-500" />,
      title: "Discover Yourself",
      description: "Through fun questions, we'll explore what makes you excited and what kind of future you dream about.",
      color: "blue"
    },
    {
      icon: <Star className="h-12 w-12 text-purple-500" />,
      title: "Find Your Match",
      description: "We'll recommend career paths that align with your personality, interests, and values.",
      color: "purple"
    },
    {
      icon: <BookOpen className="h-12 w-12 text-teal-500" />,
      title: "Learn Requirements",
      description: "Understand the education, skills, and experience needed for your dream careers.",
      color: "teal"
    },
    {
      icon: <Users className="h-12 w-12 text-pink-500" />,
      title: "Community Insights",
      description: "Hear from professionals in fields you're interested in about their daily work.",
      color: "pink"
    },
    {
      icon: <BarChart2 className="h-12 w-12 text-orange-500" />,
      title: "Growth Potential",
      description: "See salary ranges, job outlook, and advancement opportunities for each career.",
      color: "orange"
    },
    {
      icon: <Smile className="h-12 w-12 text-green-500" />,
      title: "Happiness Factors",
      description: "Learn which careers have the highest satisfaction rates and work-life balance.",
      color: "green"
    }
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto px-4">
      {/* Main Welcome Card */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.8 }}
      >
        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-20 left-20 w-32 h-32 rounded-full bg-white"></div>
            <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-white"></div>
          </div>
          <CardHeader className="text-center pb-4 relative z-10">
            <motion.div 
              className="flex justify-center mb-4"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="relative">
                <Heart className="h-16 w-16 text-white" />
                <Sparkles className="h-6 w-6 absolute -top-1 -right-1 text-yellow-300 animate-spin" />
              </div>
            </motion.div>
            <CardTitle className="text-3xl font-bold mb-2">
              Hello, Future Star!{' '}
              <Typewriter
                words={['✨', '🌟', '🚀', '💫']}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={100}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </CardTitle>
            <p className="text-xl opacity-90">
              I'm thrilled to be your career exploration guide today!
            </p>
          </CardHeader>
          <CardContent className="text-center space-y-6 relative z-10">
            <p className="text-lg leading-relaxed">
              Every great journey begins with a single step, and today, that step is discovering the amazing, 
              unique person you are! Together, we'll explore your interests, celebrate your strengths, 
              and uncover career paths that could make you truly happy.
            </p>
            
            <motion.div 
              className="bg-white/20 rounded-lg p-4 backdrop-blur-sm"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <p className="text-lg font-medium mb-2">Important to remember:</p>
              <p className="text-base">
                There's no "perfect" answer, and it's completely normal to feel unsure. 
                Every successful person started exactly where you are now!
              </p>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* What We'll Do Together */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={fadeIn}
            whileHover={{ y: -5 }}
          >
            <Card className={`bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-${feature.color}-500 h-full flex flex-col`}>
              <CardHeader className="text-center flex-grow">
                <div className="flex justify-center mb-3">
                  {feature.icon}
                </div>
                <CardTitle className={`text-xl text-${feature.color}-700`}>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Testimonial Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <Card className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white border-0 shadow-lg">
          <CardContent className="py-8 px-6">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold mb-6 text-center">What Others Are Saying</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-3">
                      <span className="text-lg">👩‍🎓</span>
                    </div>
                    <div>
                      <p className="font-medium">Sarah, 17</p>
                      <p className="text-sm opacity-80">High School Student</p>
                    </div>
                  </div>
                  <p className="italic">
                    "This helped me discover career options I never knew existed! The recommendations were so accurate to my personality."
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-3">
                      <span className="text-lg">👨‍💼</span>
                    </div>
                    <div>
                      <p className="font-medium">David, Parent</p>
                      <p className="text-sm opacity-80">Father of two</p>
                    </div>
                  </div>
                  <p className="italic">
                    "Finally a career tool that focuses on happiness and fit, not just salaries. My daughter found it incredibly helpful."
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Encouragement Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <Card className="bg-gradient-to-br from-amber-400 to-orange-500 text-white border-0 shadow-lg relative overflow-hidden">
          <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-white/10"></div>
          <div className="absolute -top-10 -left-10 w-32 h-32 rounded-full bg-white/10"></div>
          <CardContent className="text-center py-10 px-6 relative z-10">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Sparkles className="h-12 w-12 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold mb-4">Ready to Begin Your Journey?</h3>
            <p className="text-lg leading-relaxed max-w-3xl mx-auto mb-6">
              Take a deep breath and remember - this is about exploration, not perfection. Some of the most successful people changed directions multiple times before finding their calling.
            </p>
            <p className="text-base opacity-90 mb-8 font-medium">
              Be honest, be curious, and most importantly - be kind to yourself!
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={onStart}
                size="lg"
                className="bg-white text-orange-600 hover:bg-orange-50 font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <span className="flex items-center">
                  Let's Start Discovering! 
                  <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
            </motion.div>

            <div className="mt-6 text-sm opacity-80">
              <p>Approximate time: 10-15 minutes</p>
              <p>All answers are confidential</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default WelcomeSection;