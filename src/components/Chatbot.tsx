import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAuthStore } from '@/store/auth-store';
import {
  MessageCircle,
  Send,
  Bot,
  User,
  X,
  Minimize2,
  Maximize2,
  BookOpen,
  Target,
  Trophy
} from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'roadmap' | 'quiz' | 'study-plan';
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! I'm your AI Study Assistant. I can help you with:\n\n📚 Creating personalized study plans\n🎯 Setting learning goals\n📖 Generating roadmaps for subjects\n❓ Creating quizzes to test your knowledge\n\nWhat would you like to work on today?",
      sender: 'bot',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const { userProfile } = useAuthStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessageToN8n = async (message: string) => {
    try {
      // Replace with your actual n8n webhook URL
      const n8nWebhookUrl = 'https://your-n8n-instance.com/webhook/study-assistant';

      const response = await fetch(n8nWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          userProfile: {
            name: userProfile?.name,
            class: userProfile?.class,
            year: userProfile?.year,
            university: userProfile?.university,
            learningPreferences: userProfile?.learningPreferences,
            level: userProfile?.level,
            points: userProfile?.points
          },
          timestamp: new Date().toISOString()
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get response from AI assistant');
      }

      const data = await response.json();
      return data.response || data.message || 'I received your message. How can I help you with your studies?';
    } catch (error) {
      console.error('Error communicating with n8n:', error);
      return 'Sorry, I\'m having trouble connecting right now. Please try again later.';
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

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
      const botResponse = await sendMessageToN8n(inputMessage);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponse,
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error. Please try again.',
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = async (action: string) => {
    let message = '';

    switch (action) {
      case 'roadmap':
        message = `Create a study roadmap for ${userProfile?.class || 'my subjects'}`;
        break;
      case 'quiz':
        message = 'Create a quiz to test my knowledge';
        break;
      case 'study-plan':
        message = 'Help me create a personalized study plan';
        break;
      case 'goals':
        message = 'Help me set learning goals';
        break;
    }

    setInputMessage(message);
    await handleSendMessage();
  };

  const formatMessage = (content: string) => {
    return content.split('\n').map((line, index) => (
      <span key={index}>
        {line}
        {index < content.split('\n').length - 1 && <br />}
      </span>
    ));
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-8 right-6 z-30">
        <Button
          onClick={() => setIsOpen(true)}
          className="h-16 w-16 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-br from-violet-500 via-pink-500 to-orange-400 hover:scale-110 border-2 border-white/30 backdrop-blur-sm animate-pulse"
          title="Open AI Study Assistant"
        >
          <MessageCircle className="h-7 w-7 text-white drop-shadow-lg" />
          <div className="absolute -top-1 -right-1 h-5 w-5 bg-emerald-400 rounded-full border-2 border-white animate-bounce shadow-lg"></div>
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-4 z-30 max-w-[calc(100vw-1rem)] sm:max-w-[340px]">
      <Card className={`w-full shadow-2xl border-0 transition-all duration-500 ease-out max-h-[80vh] backdrop-blur-xl bg-gradient-to-br from-white/95 via-purple-50/90 to-pink-50/90 dark:from-gray-900/95 dark:via-purple-950/80 dark:to-pink-950/80 overflow-hidden ${
        isMinimized ? 'h-12 rounded-xl' : 'h-[600px] rounded-2xl'
      }`}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 px-6 bg-gradient-to-r from-violet-400 via-pink-400 to-orange-400 dark:from-violet-600 dark:via-pink-600 dark:to-orange-600 border-b-2 border-white/20 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center shadow-xl ring-2 ring-white/50 animate-pulse">
                <Bot className="h-6 w-6 text-white drop-shadow-lg" />
              </div>
              <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-yellow-400 rounded-full border-3 border-white animate-bounce shadow-lg"></div>
            </div>
            <div>
              <CardTitle className="text-xl font-bold text-white drop-shadow-lg">
                🤖 Study Buddy
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs bg-white/90 text-purple-700 font-semibold shadow-md animate-pulse">
                  🔥 Online
                </Badge>
                <span className="text-xs text-white/90 font-medium">AI Powered ✨</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(!isMinimized)}
              className="h-9 w-9 p-0 bg-white/20 hover:bg-white/30 text-white rounded-full backdrop-blur-sm transition-all duration-200 hover:scale-110"
            >
              {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="h-9 w-9 p-0 bg-red-500/80 hover:bg-red-500 text-white rounded-full backdrop-blur-sm transition-all duration-200 hover:scale-110"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="flex flex-col h-full p-0">
            {/* Quick Actions */}
            <div className="p-4 border-b bg-gradient-to-r from-violet-50 via-pink-50 to-orange-50 dark:from-violet-950/20 dark:via-pink-950/20 dark:to-orange-950/20">
              <p className="text-sm font-bold text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
                ⚡ Quick Actions
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAction('roadmap')}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-xl font-semibold"
                >
                  <Target className="h-4 w-4" />
                  🗺️ Roadmap
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAction('quiz')}
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-xl font-semibold"
                >
                  <BookOpen className="h-4 w-4" />
                  🧠 Quiz
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAction('study-plan')}
                  className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-xl font-semibold"
                >
                  <Trophy className="h-4 w-4" />
                  📚 Study Plan
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4 bg-gradient-to-b from-gray-50/50 to-white dark:from-gray-900/50 dark:to-gray-900">
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 animate-in slide-in-from-bottom-2 duration-300 ${
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {message.sender === 'bot' && (
                      <Avatar className="h-9 w-9 ring-2 ring-blue-100 dark:ring-blue-900">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg">
                          <Bot className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-blue-200'
                          : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-gray-100 dark:shadow-gray-900'
                      }`}
                    >
                      <p className={`text-sm whitespace-pre-wrap leading-relaxed ${
                        message.sender === 'user' ? 'text-white' : 'text-gray-900 dark:text-gray-100'
                      }`}>
                        {formatMessage(message.content)}
                      </p>
                      <p className={`text-xs mt-2 ${
                        message.sender === 'user'
                          ? 'text-blue-100'
                          : 'text-gray-500 dark:text-gray-400'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    {message.sender === 'user' && (
                      <Avatar className="h-9 w-9 ring-2 ring-purple-100 dark:ring-purple-900">
                        <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-lg">
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3 justify-start animate-in slide-in-from-bottom-2 duration-300">
                    <Avatar className="h-9 w-9 ring-2 ring-blue-100 dark:ring-blue-900">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-3 shadow-sm">
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t bg-gradient-to-r from-violet-50 via-pink-50 to-orange-50 dark:from-violet-950/20 dark:via-pink-950/20 dark:to-orange-950/20">
              <div className="flex gap-3 items-end max-w-full">
                <div className="flex-1 relative min-w-0">
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="💬 Drop your study questions here..."
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    disabled={isLoading}
                    className="pr-12 resize-none min-h-[44px] py-3 px-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-violet-200 dark:border-violet-700 rounded-2xl shadow-lg focus:ring-4 focus:ring-violet-300 focus:border-violet-400 transition-all duration-300 text-sm font-medium placeholder:text-gray-500"
                    maxLength={500}
                  />
                  {inputMessage.length > 400 && (
                    <div className="absolute bottom-2 right-3 text-xs text-orange-600 dark:text-orange-400 font-bold bg-white/90 dark:bg-gray-800/90 px-2 py-1 rounded-full shadow-md animate-pulse">
                      {500 - inputMessage.length} left
                    </div>
                  )}
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputMessage.trim()}
                  size="sm"
                  className="h-11 w-11 p-0 shrink-0 bg-gradient-to-r from-violet-500 via-pink-500 to-orange-500 hover:from-violet-600 hover:via-pink-600 hover:to-orange-600 text-white shadow-xl hover:shadow-2xl rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 animate-pulse"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-300 mt-2 flex items-center gap-2 font-medium">
                <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                Press Enter to send ✨
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};

export default Chatbot;
