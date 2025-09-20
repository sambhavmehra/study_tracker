import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Trophy,
  Target,
  Flame,
  Users,
  Star,
  BookOpen,
  Brain,
  Clock,
  Award,
  Medal,
  Crown,
  Zap,
  Heart,
  CheckCircle,
  Lock,
  TrendingUp,
  Calendar,
  MessageSquare
} from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  category: 'learning' | 'streaks' | 'social' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  unlockedDate?: Date;
  points: number;
}

const AchievementsPage: React.FC = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [stats, setStats] = useState({
    totalPoints: 0,
    unlockedCount: 0,
    completionRate: 0,
    currentStreak: 0
  });

  useEffect(() => {
    // Mock achievements data - in real app, this would come from API/database
    const mockAchievements: Achievement[] = [
      // Learning Achievements
      {
        id: 'first-lesson',
        title: 'First Steps',
        description: 'Complete your first lesson',
        icon: BookOpen,
        category: 'learning',
        rarity: 'common',
        progress: 1,
        maxProgress: 1,
        unlocked: true,
        unlockedDate: new Date('2024-01-15'),
        points: 10
      },
      {
        id: 'study-master',
        title: 'Study Master',
        description: 'Complete 50 lessons',
        icon: Brain,
        category: 'learning',
        rarity: 'rare',
        progress: 23,
        maxProgress: 50,
        unlocked: false,
        points: 100
      },
      {
        id: 'knowledge-seeker',
        title: 'Knowledge Seeker',
        description: 'Study for 100 hours total',
        icon: Target,
        category: 'learning',
        rarity: 'epic',
        progress: 67,
        maxProgress: 100,
        unlocked: false,
        points: 250
      },

      // Streak Achievements
      {
        id: 'week-warrior',
        title: 'Week Warrior',
        description: 'Study for 7 consecutive days',
        icon: Flame,
        category: 'streaks',
        rarity: 'common',
        progress: 7,
        maxProgress: 7,
        unlocked: true,
        unlockedDate: new Date('2024-01-20'),
        points: 25
      },
      {
        id: 'month-master',
        title: 'Month Master',
        description: 'Study for 30 consecutive days',
        icon: Calendar,
        category: 'streaks',
        rarity: 'rare',
        progress: 12,
        maxProgress: 30,
        unlocked: false,
        points: 150
      },
      {
        id: 'dedication-champion',
        title: 'Dedication Champion',
        description: 'Study for 100 consecutive days',
        icon: Crown,
        category: 'streaks',
        rarity: 'legendary',
        progress: 12,
        maxProgress: 100,
        unlocked: false,
        points: 500
      },

      // Social Achievements
      {
        id: 'social-butterfly',
        title: 'Social Butterfly',
        description: 'Join 5 study groups',
        icon: Users,
        category: 'social',
        rarity: 'common',
        progress: 3,
        maxProgress: 5,
        unlocked: false,
        points: 30
      },
      {
        id: 'helpful-mentor',
        title: 'Helpful Mentor',
        description: 'Help 10 other students',
        icon: Heart,
        category: 'social',
        rarity: 'rare',
        progress: 7,
        maxProgress: 10,
        unlocked: false,
        points: 75
      },

      // Special Achievements
      {
        id: 'speed-demon',
        title: 'Speed Demon',
        description: 'Complete a quiz in under 2 minutes',
        icon: Zap,
        category: 'special',
        rarity: 'epic',
        progress: 1,
        maxProgress: 1,
        unlocked: true,
        unlockedDate: new Date('2024-01-18'),
        points: 200
      },
      {
        id: 'perfectionist',
        title: 'Perfectionist',
        description: 'Score 100% on 10 quizzes',
        icon: Star,
        category: 'special',
        rarity: 'legendary',
        progress: 3,
        maxProgress: 10,
        unlocked: false,
        points: 300
      }
    ];

    setAchievements(mockAchievements);

    // Calculate stats
    const unlockedAchievements = mockAchievements.filter(a => a.unlocked);
    const totalPoints = unlockedAchievements.reduce((sum, a) => sum + a.points, 0);
    const completionRate = Math.round((unlockedAchievements.length / mockAchievements.length) * 100);

    setStats({
      totalPoints,
      unlockedCount: unlockedAchievements.length,
      completionRate,
      currentStreak: 12 // Mock current streak
    });
  }, []);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
      case 'rare': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'epic': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'legendary': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'learning': return BookOpen;
      case 'streaks': return Flame;
      case 'social': return Users;
      case 'special': return Star;
      default: return Trophy;
    }
  };

  const AchievementCard: React.FC<{ achievement: Achievement }> = ({ achievement }) => {
    const IconComponent = achievement.icon;
    const CategoryIcon = getCategoryIcon(achievement.category);

    return (
      <Card className={`relative transition-all duration-300 hover:shadow-lg ${
        achievement.unlocked
          ? 'border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/20'
          : 'border-gray-200 dark:border-gray-700 opacity-75'
      }`}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${
                achievement.unlocked
                  ? 'bg-green-100 dark:bg-green-900'
                  : 'bg-gray-100 dark:bg-gray-800'
              }`}>
                {achievement.unlocked ? (
                  <IconComponent className="w-6 h-6 text-green-600 dark:text-green-400" />
                ) : (
                  <Lock className="w-6 h-6 text-gray-400" />
                )}
              </div>
              <div>
                <CardTitle className="text-lg flex items-center gap-2">
                  {achievement.title}
                  {achievement.unlocked && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                </CardTitle>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className={getRarityColor(achievement.rarity)}>
                    {achievement.rarity}
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    <CategoryIcon className="w-3 h-3 mr-1" />
                    {achievement.category}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-green-600 dark:text-green-400">
                +{achievement.points} pts
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <CardDescription className="mb-4">
            {achievement.description}
          </CardDescription>

          {!achievement.unlocked && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>{achievement.progress}/{achievement.maxProgress}</span>
              </div>
              <Progress
                value={(achievement.progress / achievement.maxProgress) * 100}
                className="h-2"
              />
            </div>
          )}

          {achievement.unlocked && achievement.unlockedDate && (
            <div className="text-xs text-muted-foreground mt-2">
              Unlocked on {achievement.unlockedDate.toLocaleDateString()}
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  const filteredAchievements = (category: string) => {
    if (category === 'all') return achievements;
    return achievements.filter(a => a.category === category);
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
          Achievements
        </h1>
        <p className="text-xl text-muted-foreground">
          Track your learning journey and unlock rewards
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                <Trophy className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.totalPoints}</div>
                <div className="text-sm text-muted-foreground">Total Points</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.unlockedCount}</div>
                <div className="text-sm text-muted-foreground">Unlocked</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.completionRate}%</div>
                <div className="text-sm text-muted-foreground">Completion</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
                <Flame className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.currentStreak}</div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="learning">Learning</TabsTrigger>
          <TabsTrigger value="streaks">Streaks</TabsTrigger>
          <TabsTrigger value="social">Social</TabsTrigger>
          <TabsTrigger value="special">Special</TabsTrigger>
        </TabsList>

        {['all', 'learning', 'streaks', 'social', 'special'].map((category) => (
          <TabsContent key={category} value={category} className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAchievements(category).map((achievement) => (
                <AchievementCard key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Recent Unlocks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5" />
            Recent Unlocks
          </CardTitle>
          <CardDescription>
            Your latest achievements and milestones
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {achievements
              .filter(a => a.unlocked)
              .sort((a, b) => (b.unlockedDate?.getTime() || 0) - (a.unlockedDate?.getTime() || 0))
              .slice(0, 5)
              .map((achievement) => {
                const IconComponent = achievement.icon;
                return (
                  <div key={achievement.id} className="flex items-center gap-4 p-3 rounded-lg bg-green-50 dark:bg-green-950/20">
                    <IconComponent className="w-8 h-8 text-green-600 dark:text-green-400" />
                    <div className="flex-1">
                      <div className="font-semibold">{achievement.title}</div>
                      <div className="text-sm text-muted-foreground">{achievement.description}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-green-600 dark:text-green-400">
                        +{achievement.points} pts
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {achievement.unlockedDate?.toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AchievementsPage;
