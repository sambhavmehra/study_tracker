import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { useAuthStore } from '@/store/auth-store';
import {
  MessageSquare,
  Send,
  Bot,
  User,
  BookOpen,
  Brain,
  Lightbulb,
  Code,
  HelpCircle,
  CheckCircle,
  X,
  Sparkles,
  Target,
  Clock,
  Star,
  ArrowRight
} from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'tutor';
  timestamp: Date;
  type: 'text' | 'code' | 'explanation' | 'quiz';
  metadata?: {
    subject?: string;
    difficulty?: string;
    codeSnippet?: string;
  };
}

interface StudySession {
  id: string;
  subject: string;
  topic: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  startTime: Date;
  messages: Message[];
  completed: boolean;
}

const TutorPage: React.FC = () => {
  const [currentSession, setCurrentSession] = useState<StudySession | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [showSessionSetup, setShowSessionSetup] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const { userProfile } = useAuthStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const subjects = [
    { value: 'programming', label: 'Programming', icon: Code },
    { value: 'mathematics', label: 'Mathematics', icon: Target },
    { value: 'physics', label: 'Physics', icon: Lightbulb },
    { value: 'chemistry', label: 'Chemistry', icon: Sparkles },
    { value: 'biology', label: 'Biology', icon: Brain },
    { value: 'english', label: 'English', icon: BookOpen },
  ];

  const topics = {
    programming: ['JavaScript', 'Python', 'React', 'Node.js', 'Data Structures', 'Algorithms'],
    mathematics: ['Algebra', 'Calculus', 'Geometry', 'Statistics', 'Trigonometry'],
    physics: ['Mechanics', 'Thermodynamics', 'Electricity', 'Optics', 'Quantum Physics'],
    chemistry: ['Organic Chemistry', 'Inorganic Chemistry', 'Physical Chemistry', 'Biochemistry'],
    biology: ['Cell Biology', 'Genetics', 'Ecology', 'Human Anatomy', 'Microbiology'],
    english: ['Grammar', 'Literature', 'Writing', 'Vocabulary', 'Reading Comprehension']
  };

  const startSession = () => {
    if (!selectedSubject || !selectedTopic) {
      toast({
        title: "Missing Information",
        description: "Please select a subject and topic to start tutoring.",
        variant: "destructive"
      });
      return;
    }

    const newSession: StudySession = {
      id: Date.now().toString(),
      subject: selectedSubject,
      topic: selectedTopic,
      difficulty,
      startTime: new Date(),
      messages: [],
      completed: false
    };

    setCurrentSession(newSession);
    setShowSessionSetup(false);

    // Welcome message
    const welcomeMessage: Message = {
      id: '1',
      content: `Hello! I'm your AI Tutor specializing in ${selectedTopic}. I'll help you master this topic at a ${difficulty} level. What specific concept or problem would you like to work on?`,
      sender: 'tutor',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages([welcomeMessage]);

    toast({
      title: "Session Started!",
      description: `AI Tutor is ready to help with ${selectedTopic}`,
    });
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || !currentSession) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Simulate AI tutor response
      const tutorResponse = await generateTutorResponse(inputMessage, currentSession);

      const tutorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: tutorResponse.content,
        sender: 'tutor',
        timestamp: new Date(),
        type: tutorResponse.type,
        metadata: tutorResponse.metadata
      };

      setMessages(prev => [...prev, tutorMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error. Please try again.',
        sender: 'tutor',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

    const generateTutorResponse = async (userInput: string, session: StudySession) => {
      // Simulate AI tutor logic
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

      const responses = {
        programming: {
          beginner: [
            "Let's break this down step by step. In programming, we start with understanding variables and data types...",
            "Great question! Here's a simple code example to illustrate this concept:",
            "Remember, programming is like building with LEGO blocks. Each piece has a specific purpose..."
          ],
          intermediate: [
            "Now that you understand the basics, let's look at more complex patterns...",
            "This concept builds on what we learned earlier. Here's how it applies in practice:",
            "Let me show you a more efficient approach using advanced techniques..."
          ],
          advanced: [
            "Excellent! You're ready for advanced concepts. Let's dive into optimization and best practices...",
            "This is where things get interesting. Here's how experts approach this problem:",
            "Let's analyze the performance implications and architectural considerations..."
          ]
        }
      };

      const subjectResponses = responses[session.subject as keyof typeof responses] || responses.programming;
      const difficultyResponses = subjectResponses[session.difficulty] || subjectResponses.beginner;
      const randomResponse = difficultyResponses[Math.floor(Math.random() * difficultyResponses.length)];

      // Ensure the type is one of the allowed types
      const messageType: 'text' | 'code' | 'explanation' | 'quiz' = Math.random() > 0.7 ? 'code' : 'explanation';

      return {
        content: randomResponse,
        type: messageType,
        metadata: {
          subject: session.subject,
          difficulty: session.difficulty
        }
      };
    };

  const endSession = () => {
    if (currentSession) {
      const completedSession = { ...currentSession, completed: true, messages };
      // Here you would save to database
      console.log('Session completed:', completedSession);
    }

    setCurrentSession(null);
    setMessages([]);
    setShowSessionSetup(true);
    setSelectedSubject('');
    setSelectedTopic('');
    setDifficulty('beginner');

    toast({
      title: "Session Ended",
      description: "Great work! Your progress has been saved.",
    });
  };

  const renderMessage = (message: Message) => {
    return (
      <div className={`flex gap-3 mb-4 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
        {message.sender === 'tutor' && (
          <Avatar className="h-8 w-8 ring-2 ring-blue-100 dark:ring-blue-900">
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              <Brain className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
        )}

        <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          message.sender === 'user'
            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
            : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
        }`}>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="text-xs">
              {message.type === 'code' ? '💻 Code' : message.type === 'explanation' ? '📚 Explanation' : '💬 Text'}
            </Badge>
            <span className="text-xs opacity-70">
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <div className={`text-sm leading-relaxed ${
            message.sender === 'user' ? 'text-white' : 'text-gray-900 dark:text-gray-100'
          }`}>
            {message.content}
          </div>

          {message.metadata?.codeSnippet && (
            <div className="mt-3 p-3 bg-gray-100 dark:bg-gray-900 rounded-lg font-mono text-sm">
              {message.metadata.codeSnippet}
            </div>
          )}
        </div>

        {message.sender === 'user' && (
          <Avatar className="h-8 w-8 ring-2 ring-purple-100 dark:ring-purple-900">
            <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-600 text-white">
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    );
  };

  if (showSessionSetup) {
    return (
      <div className="space-y-6 animate-in fade-in-50 duration-500">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            AI Tutor
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get personalized tutoring from our AI assistant. Choose your subject and topic to begin an interactive learning session.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto border-2 border-dashed border-purple-200 dark:border-purple-800">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Brain className="w-6 h-6 text-purple-500" />
              Start Your Learning Session
            </CardTitle>
            <CardDescription>
              Select your preferences to begin personalized tutoring
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Subject</Label>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => {
                      const IconComponent = subject.icon;
                      return (
                        <SelectItem key={subject.value} value={subject.value}>
                          <div className="flex items-center gap-2">
                            <IconComponent className="w-4 h-4" />
                            {subject.label}
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Topic</Label>
                <Select
                  value={selectedTopic}
                  onValueChange={setSelectedTopic}
                  disabled={!selectedSubject}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedSubject && topics[selectedSubject as keyof typeof topics]?.map((topic) => (
                      <SelectItem key={topic} value={topic}>
                        {topic}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Difficulty Level</Label>
              <Select value={difficulty} onValueChange={(value) => setDifficulty(value as 'beginner' | 'intermediate' | 'advanced')}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner - Start with basics</SelectItem>
                  <SelectItem value="intermediate">Intermediate - Build on fundamentals</SelectItem>
                  <SelectItem value="advanced">Advanced - Deep dive into concepts</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={startSession}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700"
              size="lg"
            >
              <MessageSquare className="w-5 h-5 mr-2" />
              Start AI Tutoring Session
            </Button>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <Card className="text-center">
            <CardContent className="p-6">
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-blue-500" />
              <h3 className="font-semibold mb-2">Interactive Learning</h3>
              <p className="text-sm text-muted-foreground">
                Ask questions and get instant explanations tailored to your level
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <Code className="w-12 h-12 mx-auto mb-4 text-green-500" />
              <h3 className="font-semibold mb-2">Code Examples</h3>
              <p className="text-sm text-muted-foreground">
                See practical code snippets and real-world applications
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <Target className="w-12 h-12 mx-auto mb-4 text-purple-500" />
              <h3 className="font-semibold mb-2">Personalized Pace</h3>
              <p className="text-sm text-muted-foreground">
                Learning adapts to your progress and understanding
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* Session Header */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 text-white">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                <span className="font-semibold">AI Tutor Session</span>
              </div>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                {currentSession?.topic}
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                {currentSession?.difficulty}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-sm">
                <Clock className="w-4 h-4" />
                {Math.floor((Date.now() - currentSession!.startTime.getTime()) / 60000)}m
              </div>
              <Button variant="secondary" size="sm" onClick={endSession}>
                End Session
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Chat Area */}
      <Card className="flex-1 flex flex-col">
        <CardContent className="flex-1 flex flex-col p-0">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map(renderMessage)}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <Avatar className="h-8 w-8 ring-2 ring-blue-100 dark:ring-blue-900">
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                      <Brain className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-3">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div ref={messagesEndRef} />
          </ScrollArea>

          {/* Input Area */}
          <div className="border-t p-4">
            <div className="flex gap-3">
              <Textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask your tutor a question..."
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                className="resize-none min-h-[44px] max-h-32"
                disabled={isLoading}
              />
              <Button
                onClick={sendMessage}
                disabled={isLoading || !inputMessage.trim()}
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TutorPage;
