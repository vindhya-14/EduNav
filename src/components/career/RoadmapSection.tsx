
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowLeft, GraduationCap, BookOpen, Trophy, Briefcase, Users, Star, MapPin, Heart, Target } from "lucide-react";

interface RoadmapSectionProps {
  career: string;
  onBack: () => void;
  onStartOver: () => void;
}

interface RoadmapData {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  overview: string;
  highSchool: {
    subjects: string[];
    activities: string[];
    tips: string[];
  };
  college: {
    majors: string[];
    topColleges: string[];
    skills: string[];
    internships: string[];
  };
  career: {
    entryLevel: string[];
    midLevel: string[];
    senior: string[];
    salaryRange: string;
  };
  dailyLife: {
    morning: string;
    afternoon: string;
    evening: string;
    challenges: string[];
    rewards: string[];
  };
  parentTips: string[];
}

const RoadmapSection: React.FC<RoadmapSectionProps> = ({ career, onBack, onStartOver }) => {
  const [selectedTab, setSelectedTab] = useState("overview");

  const getRoadmapData = (careerName: string): RoadmapData => {
    const roadmaps: Record<string, RoadmapData> = {
      "Software Developer/Engineer": {
        name: "Software Developer/Engineer",
        icon: Briefcase,
        overview: "Software developers create the apps, websites, and programs that power our digital world. From social media platforms to medical devices, they solve problems through code and creativity.",
        highSchool: {
          subjects: ["Computer Science/Programming", "Advanced Mathematics", "Physics", "English (for communication)"],
          activities: ["Join coding clubs", "Participate in hackathons", "Build personal projects", "Take online coding courses"],
          tips: [
            "Start with beginner-friendly languages like Python or JavaScript",
            "Create a GitHub account to showcase your projects",
            "Practice coding problems on platforms like CodeAcademy or Khan Academy",
            "Don't worry if coding feels hard at first - everyone struggles initially!"
          ]
        },
        college: {
          majors: ["Computer Science", "Software Engineering", "Information Technology", "Computer Engineering"],
          topColleges: ["MIT", "Stanford", "Carnegie Mellon", "UC Berkeley", "Georgia Tech", "Local state universities with strong CS programs"],
          skills: ["Programming languages", "Problem-solving", "Software design", "Database management", "Web development"],
          internships: ["Tech companies", "Startups", "Government agencies", "Non-profits needing tech help", "Local businesses"]
        },
        career: {
          entryLevel: ["Junior Developer", "Software Engineer I", "Web Developer", "Mobile App Developer"],
          midLevel: ["Senior Software Engineer", "Full-Stack Developer", "Technical Lead", "Product Manager"],
          senior: ["Principal Engineer", "Engineering Manager", "CTO", "Tech Entrepreneur"],
          salaryRange: "$65,000 - $200,000+ (varies by location and experience)"
        },
        dailyLife: {
          morning: "Check emails, review code from teammates, plan the day's coding tasks",
          afternoon: "Write and test code, solve bugs, attend team meetings, collaborate on projects",
          evening: "Code reviews, learning new technologies, sometimes flexible work-from-home time",
          challenges: ["Debugging complex problems", "Learning new technologies constantly", "Managing project deadlines"],
          rewards: ["Creating something used by thousands", "High salary potential", "Flexible work arrangements", "Constant learning"]
        },
        parentTips: [
          "Encourage coding as a creative outlet, not just technical skill",
          "Support their project ideas, even if they seem simple",
          "Help them balance screen time with other activities",
          "Connect them with local coding meetups or mentors"
        ]
      },
      "Healthcare Professional": {
        name: "Healthcare Professional",
        icon: Heart,
        overview: "Healthcare professionals dedicate their lives to healing, caring for, and improving the health of others. This field offers numerous paths from direct patient care to medical research.",
        highSchool: {
          subjects: ["Biology", "Chemistry", "Physics", "Advanced Mathematics", "Psychology"],
          activities: ["Volunteer at hospitals", "Join health-focused clubs", "Shadow healthcare workers", "Take first aid courses"],
          tips: [
            "Focus on building strong science foundations",
            "Volunteer to gain healthcare experience",
            "Develop empathy and communication skills",
            "Maintain high grades - healthcare programs are competitive"
          ]
        },
        college: {
          majors: ["Pre-med", "Nursing", "Biology", "Chemistry", "Public Health", "Psychology"],
          topColleges: ["Johns Hopkins", "Harvard", "Stanford Medical", "Local universities with medical programs", "Community colleges for nursing"],
          skills: ["Medical knowledge", "Patient care", "Critical thinking", "Communication", "Stress management"],
          internships: ["Hospitals", "Clinics", "Research labs", "Public health departments", "Medical NGOs"]
        },
        career: {
          entryLevel: ["Registered Nurse", "Medical Assistant", "Lab Technician", "Physical Therapy Assistant"],
          midLevel: ["Nurse Practitioner", "Physician Assistant", "Specialist Doctor", "Healthcare Administrator"],
          senior: ["Chief Medical Officer", "Department Head", "Medical Researcher", "Healthcare Entrepreneur"],
          salaryRange: "$45,000 - $300,000+ (varies greatly by specialization)"
        },
        dailyLife: {
          morning: "Patient rounds, reviewing charts, coordinating with medical team",
          afternoon: "Patient consultations, treatments, procedures, documentation",
          evening: "Following up on patient care, continuing education, sometimes on-call duties",
          challenges: ["Emotional demands", "Long hours", "Life-or-death decisions", "Constant learning"],
          rewards: ["Saving lives", "Deep personal fulfillment", "Job security", "Respected profession"]
        },
        parentTips: [
          "Support their empathy development through volunteer work",
          "Help them understand the commitment healthcare requires",
          "Encourage science education but don't pressure perfection",
          "Connect them with healthcare professionals for mentorship"
        ]
      },
      "Creative Professional (Designer/Artist/Writer)": {
        name: "Creative Professional",
        icon: Star,
        overview: "Creative professionals use their artistic talents to solve problems, tell stories, and bring beauty into the world through various mediums including design, writing, and multimedia.",
        highSchool: {
          subjects: ["Art", "English/Creative Writing", "Digital Media", "Psychology", "Business (for freelancing)"],
          activities: ["Art clubs", "School newspaper", "Theater productions", "Photography", "Online portfolio building"],
          tips: [
            "Build a portfolio early - quality over quantity",
            "Experiment with different creative mediums",
            "Learn digital tools like Adobe Creative Suite",
            "Don't let others discourage your creative dreams"
          ]
        },
        college: {
          majors: ["Graphic Design", "Fine Arts", "Creative Writing", "Digital Media", "Marketing with creative focus"],
          topColleges: ["RISD", "Art Center", "Parsons", "Local art schools", "Universities with strong creative programs"],
          skills: ["Creative software", "Visual communication", "Storytelling", "Client relations", "Business skills"],
          internships: ["Design agencies", "Publishing companies", "Marketing firms", "Museums", "Media companies"]
        },
        career: {
          entryLevel: ["Junior Designer", "Content Creator", "Assistant Art Director", "Freelance Artist"],
          midLevel: ["Senior Designer", "Creative Director", "Published Author", "Art Director"],
          senior: ["Creative Agency Owner", "Best-selling Author", "Gallery Artist", "Creative Consultant"],
          salaryRange: "$35,000 - $150,000+ (highly variable, often project-based)"
        },
        dailyLife: {
          morning: "Brainstorming sessions, client emails, reviewing project briefs",
          afternoon: "Creating designs/content, client presentations, revisions, collaboration",
          evening: "Personal projects, inspiration research, networking events, portfolio updates",
          challenges: ["Inconsistent income", "Client feedback cycles", "Creative blocks", "Self-promotion"],
          rewards: ["Creative freedom", "Seeing your work published/displayed", "Flexible schedule", "Personal expression"]
        },
        parentTips: [
          "Value their creative expression even if it's not traditional",
          "Help them understand the business side of creative work",
          "Support their portfolio development with materials/software",
          "Connect them with working creative professionals"
        ]
      },
      "Business Leader/Entrepreneur": {
        name: "Business Leader/Entrepreneur",
        icon: Target,
        overview: "Business leaders and entrepreneurs drive economic growth by starting companies, leading teams, and making strategic decisions that shape how organizations operate and compete.",
        highSchool: {
          subjects: ["Business/Economics", "Mathematics", "English/Communication", "Psychology", "Statistics"],
          activities: ["DECA/FBLA", "Start a small business", "Lead student organizations", "Debate team"],
          tips: [
            "Practice leadership in any opportunity",
            "Start small business ventures (even simple ones)",
            "Learn about money management and investing",
            "Develop strong communication skills"
          ]
        },
        college: {
          majors: ["Business Administration", "Economics", "Marketing", "Finance", "Entrepreneurship"],
          topColleges: ["Wharton", "Harvard Business", "Stanford", "Local business schools", "State universities with strong business programs"],
          skills: ["Leadership", "Financial analysis", "Strategic thinking", "Networking", "Communication"],
          internships: ["Corporations", "Startups", "Consulting firms", "Non-profits", "Government agencies"]
        },
        career: {
          entryLevel: ["Business Analyst", "Marketing Coordinator", "Sales Representative", "Management Trainee"],
          midLevel: ["Project Manager", "Department Manager", "Business Development", "Marketing Manager"],
          senior: ["VP of Operations", "CEO", "Business Owner", "Executive Consultant"],
          salaryRange: "$45,000 - $500,000+ (entrepreneurship income highly variable)"
        },
        dailyLife: {
          morning: "Strategy meetings, reviewing performance metrics, planning daily priorities",
          afternoon: "Team meetings, client calls, decision making, problem solving",
          evening: "Networking events, strategic planning, learning about industry trends",
          challenges: ["High pressure decisions", "Managing people", "Economic uncertainty", "Long hours"],
          rewards: ["Leadership impact", "High earning potential", "Creating jobs", "Building something lasting"]
        },
        parentTips: [
          "Encourage leadership opportunities at school and in community",
          "Support their entrepreneurial ideas, however small",
          "Help them learn money management early",
          "Connect them with local business leaders for mentorship"
        ]
      },
      "Educator/Teacher": {
        name: "Educator/Teacher",
        icon: GraduationCap,
        overview: "Educators shape the future by inspiring learning, developing young minds, and passing on knowledge that empowers the next generation to achieve their dreams.",
        highSchool: {
          subjects: ["Subject you want to teach", "Psychology", "English/Communication", "Education courses if available"],
          activities: ["Tutoring younger students", "Teaching assistant roles", "Youth programs", "Education volunteer work"],
          tips: [
            "Practice explaining concepts to others",
            "Volunteer with children or teens",
            "Develop patience and empathy",
            "Excel in your favorite subject areas"
          ]
        },
        college: {
          majors: ["Education", "Subject-specific major + Teaching credential", "Child Development", "Educational Psychology"],
          topColleges: ["Teachers College Columbia", "Vanderbilt Peabody", "Local universities with education programs", "Community colleges for early childhood"],
          skills: ["Communication", "Patience", "Curriculum development", "Classroom management", "Assessment"],
          internships: ["Student teaching", "Summer camps", "Tutoring centers", "Educational non-profits", "Museums"]
        },
        career: {
          entryLevel: ["Elementary Teacher", "Middle School Teacher", "High School Teacher", "Special Education Teacher"],
          midLevel: ["Department Head", "Curriculum Specialist", "Instructional Coach", "Vice Principal"],
          senior: ["Principal", "Superintendent", "Education Consultant", "University Professor"],
          salaryRange: "$40,000 - $80,000 (varies by state and level, plus excellent benefits)"
        },
        dailyLife: {
          morning: "Prepare lessons, set up classroom, review student work",
          afternoon: "Teach classes, mentor students, collaborate with colleagues, parent communication",
          evening: "Grade papers, plan lessons, attend school events, professional development",
          challenges: ["Limited resources", "Diverse learning needs", "Administrative demands", "Emotional investment"],
          rewards: ["Student success moments", "Summer breaks", "Making lasting impact", "Job security"]
        },
        parentTips: [
          "Support their natural teaching moments with siblings/friends",
          "Help them gain experience with children through volunteering",
          "Understand the commitment and respect the profession",
          "Connect them with inspiring teachers for mentorship"
        ]
      },
      "Engineer (Various Fields)": {
        name: "Engineer (Various Fields)",
        icon: MapPin,
        overview: "Engineers solve complex problems by applying science and mathematics to design, build, and improve everything from bridges and buildings to medical devices and renewable energy systems.",
        highSchool: {
          subjects: ["Advanced Mathematics (Calculus)", "Physics", "Chemistry", "Computer Science", "Technical Drawing"],
          activities: ["Robotics club", "Science fairs", "Math competitions", "Building/maker spaces", "Engineering summer camps"],
          tips: [
            "Develop strong math and science foundations",
            "Build things with your hands - Legos, models, repairs",
            "Ask 'How does this work?' about everything around you",
            "Don't be discouraged if math/science feels challenging"
          ]
        },
        college: {
          majors: ["Mechanical Engineering", "Electrical Engineering", "Civil Engineering", "Chemical Engineering", "Biomedical Engineering"],
          topColleges: ["MIT", "Caltech", "Georgia Tech", "Purdue", "UC Berkeley", "Local ABET-accredited engineering programs"],
          skills: ["Problem-solving", "Technical design", "Project management", "Computer programming", "Mathematical modeling"],
          internships: ["Engineering firms", "Manufacturing companies", "Government agencies", "Research labs", "Tech companies"]
        },
        career: {
          entryLevel: ["Design Engineer", "Project Engineer", "Research Engineer", "Quality Engineer"],
          midLevel: ["Senior Engineer", "Lead Engineer", "Project Manager", "Systems Engineer"],
          senior: ["Principal Engineer", "Engineering Manager", "Chief Technology Officer", "Engineering Consultant"],
          salaryRange: "$65,000 - $160,000+ (varies by specialization and experience)"
        },
        dailyLife: {
          morning: "Review project requirements, check technical drawings, plan engineering tasks",
          afternoon: "Design solutions, run tests/simulations, collaborate with teams, solve technical problems",
          evening: "Document work, research new technologies, sometimes work on personal engineering projects",
          challenges: ["Complex problem-solving", "Meeting safety regulations", "Project deadlines", "Keeping up with technology"],
          rewards: ["Seeing your designs built and used", "High problem-solving satisfaction", "Good salary and job security", "Making things that improve lives"]
        },
        parentTips: [
          "Encourage their curiosity about how things work",
          "Support hands-on building activities and STEM camps",
          "Help them see engineering everywhere in daily life",
          "Connect them with local engineers for mentorship opportunities"
        ]
      }
    };

    return roadmaps[careerName] || roadmaps["Software Developer/Engineer"];
  };

  const roadmapData = getRoadmapData(career);
  const IconComponent = roadmapData.icon;

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0 shadow-2xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <Button
              onClick={onBack}
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Results
            </Button>
            <Button
              onClick={onStartOver}
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              Start Over
            </Button>
          </div>
          
          <div className="text-center mt-4">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-white/20 rounded-full">
                <IconComponent className="h-12 w-12 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold mb-2">
              Your Journey to Becoming a {roadmapData.name}
            </CardTitle>
            <p className="text-xl opacity-90">
              Every step of the way, clearly mapped out just for you! 🗺️
            </p>
          </div>
        </CardHeader>
      </Card>

      {/* Tabs Navigation */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-white shadow-lg border-2 border-purple-100">
          <TabsTrigger value="overview" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
            <Heart className="h-4 w-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="highschool" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
            <BookOpen className="h-4 w-4 mr-2" />
            High School
          </TabsTrigger>
          <TabsTrigger value="college" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
            <GraduationCap className="h-4 w-4 mr-2" />
            College
          </TabsTrigger>
          <TabsTrigger value="career" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
            <Briefcase className="h-4 w-4 mr-2" />
            Career Path
          </TabsTrigger>
          <TabsTrigger value="daily" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
            <Users className="h-4 w-4 mr-2" />
            Daily Life
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-purple-200">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-800">What Does a {roadmapData.name} Do?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-purple-700 leading-relaxed">{roadmapData.overview}</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200">
            <CardHeader>
              <CardTitle className="text-2xl text-green-800 flex items-center">
                <Heart className="h-6 w-6 mr-2" />
                Special Message for Parents
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {roadmapData.parentTips.map((tip, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <Badge className="bg-green-500 text-white mt-1">Tip {index + 1}</Badge>
                  <p className="text-green-800">{tip}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* High School Tab */}
        <TabsContent value="highschool" className="space-y-6">
          <Card className="border-2 border-blue-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
              <CardTitle className="text-2xl flex items-center">
                <BookOpen className="h-6 w-6 mr-2" />
                High School Roadmap
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Subjects */}
              <div>
                <h4 className="text-xl font-bold text-blue-800 mb-3">📚 Focus on These Subjects:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {roadmapData.highSchool.subjects.map((subject, index) => (
                    <Badge key={index} variant="outline" className="p-2 text-center border-blue-300 text-blue-700">
                      {subject}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Activities */}
              <div>
                <h4 className="text-xl font-bold text-purple-800 mb-3">🎯 Extracurricular Activities:</h4>
                <div className="space-y-2">
                  {roadmapData.highSchool.activities.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="text-purple-500">•</span>
                      <span className="text-purple-700">{activity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div>
                <h4 className="text-xl font-bold text-green-800 mb-3">💡 Pro Tips for Success:</h4>
                <div className="space-y-3">
                  {roadmapData.highSchool.tips.map((tip, index) => (
                    <div key={index} className="bg-green-50 p-3 rounded-lg border border-green-200">
                      <p className="text-green-800">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* College Tab */}
        <TabsContent value="college" className="space-y-6">
          <Card className="border-2 border-purple-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <CardTitle className="text-2xl flex items-center">
                <GraduationCap className="h-6 w-6 mr-2" />
                College & University Path
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Majors */}
              <div>
                <h4 className="text-xl font-bold text-purple-800 mb-3">🎓 Recommended Majors:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {roadmapData.college.majors.map((major, index) => (
                    <Badge key={index} variant="outline" className="p-2 text-center border-purple-300 text-purple-700">
                      {major}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Top Colleges */}
              <div>
                <h4 className="text-xl font-bold text-blue-800 mb-3">🏛️ Top Colleges to Consider:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {roadmapData.college.topColleges.map((college, index) => (
                    <div key={index} className="bg-blue-50 p-2 rounded border border-blue-200 text-center">
                      <span className="text-blue-700 font-medium">{college}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills to Develop */}
              <div>
                <h4 className="text-xl font-bold text-green-800 mb-3">⚡ Key Skills to Develop:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {roadmapData.college.skills.map((skill, index) => (
                    <Badge key={index} className="bg-green-500 text-white p-2 text-center">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Internships */}
              <div>
                <h4 className="text-xl font-bold text-orange-800 mb-3">🚀 Internship Opportunities:</h4>
                <div className="space-y-2">
                  {roadmapData.college.internships.map((internship, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="text-orange-500">•</span>
                      <span className="text-orange-700">{internship}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Career Path Tab */}
        <TabsContent value="career" className="space-y-6">
          <Card className="border-2 border-green-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-green-500 to-teal-500 text-white">
              <CardTitle className="text-2xl flex items-center">
                <Trophy className="h-6 w-6 mr-2" />
                Career Progression Path
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Entry Level */}
              <div>
                <h4 className="text-xl font-bold text-green-800 mb-3">🌱 Entry Level (0-3 years):</h4>
                <div className="grid grid-cols-2 gap-3">
                  {roadmapData.career.entryLevel.map((role, index) => (
                    <Badge key={index} className="bg-green-100 text-green-800 p-2 text-center border border-green-300">
                      {role}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Mid Level */}
              <div>
                <h4 className="text-xl font-bold text-blue-800 mb-3">🚀 Mid Level (3-7 years):</h4>
                <div className="grid grid-cols-2 gap-3">
                  {roadmapData.career.midLevel.map((role, index) => (
                    <Badge key={index} className="bg-blue-100 text-blue-800 p-2 text-center border border-blue-300">
                      {role}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Senior Level */}
              <div>
                <h4 className="text-xl font-bold text-purple-800 mb-3">👑 Senior Level (7+ years):</h4>
                <div className="grid grid-cols-2 gap-3">
                  {roadmapData.career.senior.map((role, index) => (
                    <Badge key={index} className="bg-purple-100 text-purple-800 p-2 text-center border border-purple-300">
                      {role}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Salary Information */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border-2 border-yellow-300">
                <h4 className="text-xl font-bold text-orange-800 mb-2 flex items-center">
                  <Trophy className="h-5 w-5 mr-2" />
                  Earning Potential:
                </h4>
                <p className="text-lg text-orange-700 font-semibold">{roadmapData.career.salaryRange}</p>
                <p className="text-sm text-orange-600 mt-1">
                  *Salaries vary by location, company size, and experience level
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Daily Life Tab */}
        <TabsContent value="daily" className="space-y-6">
          <Card className="border-2 border-pink-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-pink-500 to-rose-500 text-white">
              <CardTitle className="text-2xl flex items-center">
                <Users className="h-6 w-6 mr-2" />
                A Day in the Life
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Daily Schedule */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-200">
                  <h4 className="font-bold text-yellow-800 mb-2">🌅 Morning</h4>
                  <p className="text-yellow-700">{roadmapData.dailyLife.morning}</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border-2 border-orange-200">
                  <h4 className="font-bold text-orange-800 mb-2">☀️ Afternoon</h4>
                  <p className="text-orange-700">{roadmapData.dailyLife.afternoon}</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
                  <h4 className="font-bold text-purple-800 mb-2">🌙 Evening</h4>
                  <p className="text-purple-700">{roadmapData.dailyLife.evening}</p>
                </div>
              </div>

              {/* Challenges and Rewards */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xl font-bold text-red-800 mb-3 flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Daily Challenges:
                  </h4>
                  <div className="space-y-2">
                    {roadmapData.dailyLife.challenges.map((challenge, index) => (
                      <div key={index} className="bg-red-50 p-2 rounded border border-red-200">
                        <span className="text-red-700">{challenge}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-xl font-bold text-green-800 mb-3 flex items-center">
                    <Star className="h-5 w-5 mr-2" />
                    Daily Rewards:
                  </h4>
                  <div className="space-y-2">
                    {roadmapData.dailyLife.rewards.map((reward, index) => (
                      <div key={index} className="bg-green-50 p-2 rounded border border-green-200">
                        <span className="text-green-700">{reward}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Final Encouragement */}
      <Card className="bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300">
        <CardContent className="text-center py-8">
          <Heart className="h-12 w-12 text-purple-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-purple-800 mb-4">
            You've Got This! 💪
          </h3>
          <p className="text-lg text-purple-700 leading-relaxed max-w-3xl mx-auto mb-6">
            Remember, this roadmap is a guide, not a rigid rule book. Every successful person's journey 
            looks different, and yours will be uniquely yours. Take it one step at a time, celebrate 
            small wins, and know that I believe in your amazing potential!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onBack}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold"
            >
              Explore Other Careers
            </Button>
            <Button
              onClick={onStartOver}
              variant="outline"
              className="border-purple-500 text-purple-600 hover:bg-purple-50"
            >
              Start Fresh Journey
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RoadmapSection;
