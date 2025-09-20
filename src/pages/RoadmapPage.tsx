import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useAuthStore } from '@/store/auth-store';
import {
  Map,
  Target,
  Clock,
  CheckCircle,
  Circle,
  Plus,
  Edit,
  Trash2,
  BookOpen,
  Brain,
  Trophy,
  Calendar,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  duration: number; // in hours
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  completed: boolean;
  resources: string[];
  prerequisites: string[];
}

interface Roadmap {
  id: string;
  title: string;
  subject: string;
  description: string;
  totalDuration: number;
  steps: RoadmapStep[];
  createdAt: Date;
  progress: number;
}

const RoadmapPage: React.FC = () => {
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [selectedRoadmap, setSelectedRoadmap] = useState<Roadmap | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newRoadmap, setNewRoadmap] = useState({
    title: '',
    subject: '',
    description: '',
    duration: 40
  });
  const { toast } = useToast();
  const { userProfile } = useAuthStore();

  // Mock data for demonstration
  useEffect(() => {
    const mockRoadmaps: Roadmap[] = [
      {
        id: '1',
        title: 'Complete Web Development Bootcamp',
        subject: 'Web Development',
        description: 'A comprehensive roadmap to become a full-stack web developer',
        totalDuration: 120,
        progress: 35,
        createdAt: new Date('2024-01-15'),
        steps: [
          {
            id: '1',
            title: 'HTML & CSS Fundamentals',
            description: 'Learn the basics of HTML structure and CSS styling',
            duration: 20,
            difficulty: 'beginner',
            completed: true,
            resources: ['MDN HTML Docs', 'CSS Tricks'],
            prerequisites: []
          },
          {
            id: '2',
            title: 'JavaScript Basics',
            description: 'Master JavaScript fundamentals and DOM manipulation',
            duration: 30,
            difficulty: 'beginner',
            completed: true,
            resources: ['JavaScript.info', 'Eloquent JavaScript'],
            prerequisites: ['1']
          },
          {
            id: '3',
            title: 'React Framework',
            description: 'Build modern web applications with React',
            duration: 40,
            difficulty: 'intermediate',
            completed: false,
            resources: ['React Docs', 'React Router'],
            prerequisites: ['2']
          },
          {
            id: '4',
            title: 'Node.js & Express',
            description: 'Create server-side applications with Node.js',
            duration: 30,
            difficulty: 'intermediate',
            completed: false,
            resources: ['Node.js Docs', 'Express.js Guide'],
            prerequisites: ['2']
          }
        ]
      },
      {
        id: '2',
        title: 'Data Structures & Algorithms',
        subject: 'Computer Science',
        description: 'Master the fundamentals of DSA for coding interviews',
        totalDuration: 80,
        progress: 60,
        createdAt: new Date('2024-02-01'),
        steps: [
          {
            id: '1',
            title: 'Arrays & Strings',
            description: 'Learn array and string manipulation techniques',
            duration: 15,
            difficulty: 'beginner',
            completed: true,
            resources: ['LeetCode', 'GeeksforGeeks'],
            prerequisites: []
          },
          {
            id: '2',
            title: 'Linked Lists',
            description: 'Understand linked list data structures',
            duration: 20,
            difficulty: 'intermediate',
            completed: true,
            resources: ['Visualgo', 'CLRS Book'],
            prerequisites: ['1']
          },
          {
            id: '3',
            title: 'Trees & Graphs',
            description: 'Master tree and graph algorithms',
            duration: 45,
            difficulty: 'advanced',
            completed: false,
            resources: ['Algorithm Design Manual', 'Competitive Programming'],
            prerequisites: ['2']
          }
        ]
      }
    ];
    setRoadmaps(mockRoadmaps);
  }, []);

  const generateAIRoadmap = async () => {
    if (!newRoadmap.subject || !newRoadmap.title) {
      toast({
        title: "Missing Information",
        description: "Please provide a subject and title for the roadmap.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Generating Roadmap",
      description: "AI is creating your personalized study roadmap...",
    });

    // Simulate AI generation
    setTimeout(() => {
      const aiRoadmap: Roadmap = {
        id: Date.now().toString(),
        title: newRoadmap.title,
        subject: newRoadmap.subject,
        description: `AI-generated roadmap for ${newRoadmap.subject}`,
        totalDuration: newRoadmap.duration,
        progress: 0,
        createdAt: new Date(),
        steps: [
          {
            id: '1',
            title: 'Foundation Concepts',
            description: 'Build strong foundational knowledge',
            duration: Math.floor(newRoadmap.duration * 0.3),
            difficulty: 'beginner',
            completed: false,
            resources: ['Official Documentation', 'Beginner Tutorials'],
            prerequisites: []
          },
          {
            id: '2',
            title: 'Core Principles',
            description: 'Dive deep into core concepts and principles',
            duration: Math.floor(newRoadmap.duration * 0.4),
            difficulty: 'intermediate',
            completed: false,
            resources: ['Advanced Guides', 'Practice Projects'],
            prerequisites: ['1']
          },
          {
            id: '3',
            title: 'Advanced Topics',
            description: 'Master advanced concepts and real-world applications',
            duration: Math.floor(newRoadmap.duration * 0.3),
            difficulty: 'advanced',
            completed: false,
            resources: ['Research Papers', 'Expert Blogs'],
            prerequisites: ['2']
          }
        ]
      };

      setRoadmaps(prev => [...prev, aiRoadmap]);
      setIsCreating(false);
      setNewRoadmap({ title: '', subject: '', description: '', duration: 40 });

      toast({
        title: "Roadmap Created!",
        description: "Your personalized AI roadmap is ready to explore.",
      });
    }, 2000);
  };

  const toggleStepCompletion = (roadmapId: string, stepId: string) => {
    setRoadmaps(prev => prev.map(roadmap => {
      if (roadmap.id === roadmapId) {
        const updatedSteps = roadmap.steps.map(step => {
          if (step.id === stepId) {
            return { ...step, completed: !step.completed };
          }
          return step;
        });

        const completedSteps = updatedSteps.filter(step => step.completed).length;
        const progress = Math.round((completedSteps / updatedSteps.length) * 100);

        return { ...roadmap, steps: updatedSteps, progress };
      }
      return roadmap;
    }));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Learning Roadmaps
          </h1>
          <p className="text-muted-foreground mt-2">
            Personalized study paths powered by AI to accelerate your learning journey
          </p>
        </div>
        <Button
          onClick={() => setIsCreating(true)}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Roadmap
        </Button>
      </div>

      {/* Create Roadmap Modal */}
      {isCreating && (
        <Card className="border-2 border-dashed border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-500" />
              Create AI Roadmap
            </CardTitle>
            <CardDescription>
              Let AI create a personalized learning path for you
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Roadmap Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Master React Development"
                  value={newRoadmap.title}
                  onChange={(e) => setNewRoadmap(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Select value={newRoadmap.subject} onValueChange={(value) => setNewRoadmap(prev => ({ ...prev, subject: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web-development">Web Development</SelectItem>
                    <SelectItem value="data-science">Data Science</SelectItem>
                    <SelectItem value="machine-learning">Machine Learning</SelectItem>
                    <SelectItem value="mobile-development">Mobile Development</SelectItem>
                    <SelectItem value="devops">DevOps</SelectItem>
                    <SelectItem value="cybersecurity">Cybersecurity</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Describe your learning goals..."
                value={newRoadmap.description}
                onChange={(e) => setNewRoadmap(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Estimated Duration (hours)</Label>
              <Input
                id="duration"
                type="number"
                value={newRoadmap.duration}
                onChange={(e) => setNewRoadmap(prev => ({ ...prev, duration: parseInt(e.target.value) || 40 }))}
              />
            </div>
            <div className="flex gap-2 pt-4">
              <Button onClick={generateAIRoadmap} className="flex-1">
                <Brain className="w-4 h-4 mr-2" />
                Generate with AI
              </Button>
              <Button variant="outline" onClick={() => setIsCreating(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Roadmaps Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {roadmaps.map((roadmap, index) => (
          <Card
            key={roadmap.id}
            className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 shadow-lg bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">{roadmap.title}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    {roadmap.subject}
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {roadmap.progress}% Complete
                </Badge>
              </div>
              <Progress value={roadmap.progress} className="mt-4" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {roadmap.totalDuration}h total
                  </span>
                  <span className="flex items-center gap-1">
                    <Target className="w-4 h-4" />
                    {roadmap.steps.length} steps
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Recent Steps:</h4>
                  {roadmap.steps.slice(0, 2).map((step) => (
                    <div key={step.id} className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 dark:bg-gray-800">
                      {step.completed ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <Circle className="w-4 h-4 text-gray-400" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm font-medium">{step.title}</p>
                        <p className="text-xs text-muted-foreground">{step.duration}h • {step.difficulty}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setSelectedRoadmap(roadmap)}
                >
                  View Full Roadmap
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Roadmap View */}
      {selectedRoadmap && (
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">{selectedRoadmap.title}</CardTitle>
                <CardDescription>{selectedRoadmap.description}</CardDescription>
              </div>
              <Button variant="outline" onClick={() => setSelectedRoadmap(null)}>
                Close
              </Button>
            </div>
            <div className="flex items-center gap-4 mt-4">
              <Badge variant="secondary">{selectedRoadmap.subject}</Badge>
              <Badge variant="outline">{selectedRoadmap.totalDuration}h total</Badge>
              <Badge variant="outline">{selectedRoadmap.progress}% complete</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {selectedRoadmap.steps.map((step, index) => (
                <div key={step.id} className="relative">
                  {index < selectedRoadmap.steps.length - 1 && (
                    <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-200 dark:bg-gray-700"></div>
                  )}
                  <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      step.completed
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                    }`}>
                      {step.completed ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : (
                        <span className="text-sm font-bold">{index + 1}</span>
                      )}
                    </div>
                    <Card className={`flex-1 ${step.completed ? 'bg-green-50 dark:bg-green-950 border-green-200' : ''}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">{step.title}</h3>
                            <p className="text-muted-foreground mt-1">{step.description}</p>
                          </div>
                          <Button
                            variant={step.completed ? "secondary" : "outline"}
                            size="sm"
                            onClick={() => toggleStepCompletion(selectedRoadmap.id, step.id)}
                          >
                            {step.completed ? 'Completed' : 'Mark Complete'}
                          </Button>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {step.duration}h
                          </span>
                          <Badge className={getDifficultyColor(step.difficulty)}>
                            {step.difficulty}
                          </Badge>
                        </div>
                        {step.resources.length > 0 && (
                          <div className="mt-3">
                            <p className="text-sm font-medium mb-2">Resources:</p>
                            <div className="flex flex-wrap gap-2">
                              {step.resources.map((resource, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {resource}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default RoadmapPage;
