import React, { useEffect } from 'react';
import { useAuthStore } from '@/store/auth-store';
import { useProfileStore } from '@/store/profile-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import StudySessionForm from '@/components/study/StudySessionForm';
import StudyCalendar from '@/components/study/StudyCalendar';
import {
  Trophy,
  Target,
  BookOpen,
  Flame,
  Star,
  TrendingUp,
  Calendar,
  Award,
  Clock,
  Brain,
  Plus
} from 'lucide-react';

const DashboardPage: React.FC = () => {
  const { user } = useAuthStore();
  const { profile, recentSessions, loadProfile, loadRecentSessions } = useProfileStore();

  useEffect(() => {
    loadProfile();
    loadRecentSessions();
  }, [loadProfile, loadRecentSessions]);

  // Use profile data or fallback to defaults
  const stats = profile?.stats || {
    total_points: 0,
    level: 1,
    current_streak: 0,
    longest_streak: 0,
    study_time: 0,
    sessions_completed: 0,
    last_study_date: ''
  };

  const getLevelProgress = () => {
    const pointsInCurrentLevel = stats.total_points % 100;
    return (pointsInCurrentLevel / 100) * 100;
  };

  const getPointsToNextLevel = () => {
    const pointsInCurrentLevel = stats.total_points % 100;
    return 100 - pointsInCurrentLevel;
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Welcome back, {(profile?.name && profile.name !== 'Learner') ? profile.name : (user?.displayName || user?.email?.split('@')[0] || 'Learner')}! 🚀
        </h1>
        <p className="text-lg text-muted-foreground">
          {stats.current_streak > 0
            ? `Ready to continue your learning journey? You're on a ${stats.current_streak}-day streak!`
            : "Ready to start your learning journey? Let's build that streak!"
          }
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Level</p>
                <p className="text-2xl font-bold text-primary">{stats.level}</p>
              </div>
              <Trophy className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Points</p>
                <p className="text-2xl font-bold text-accent">{stats.total_points}</p>
              </div>
              <Star className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-success/5 to-success/10 border-success/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Streak</p>
                <p className="text-2xl font-bold text-success">{stats.current_streak} days</p>
              </div>
              <Flame className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-warning/5 to-warning/10 border-warning/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Study Time</p>
                <p className="text-2xl font-bold text-warning">{Math.floor(stats.study_time / 60)}h</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Progress Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Learning Progress
            </CardTitle>
            <CardDescription>Your journey at a glance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Level {stats.level} Progress</span>
                <span className="text-sm text-muted-foreground">
                  {getPointsToNextLevel()} pts to next level
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                  style={{ width: `${getLevelProgress()}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">{stats.sessions_completed}</p>
                <p className="text-sm text-muted-foreground">Sessions Completed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">{stats.longest_streak}</p>
                <p className="text-sm text-muted-foreground">Longest Streak</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Recent Sessions
            </CardTitle>
            <CardDescription>Your latest study activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSessions.length > 0 ? (
                recentSessions.slice(0, 3).map((session, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        Studied {session.topics.join(', ')}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {session.duration} minutes • {new Date(session.study_date).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant="secondary" className="ml-4">
                      +{session.points} pts
                    </Badge>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-muted-foreground">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No study sessions yet</p>
                  <p className="text-sm">Record your first session to get started!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Study Session Form and Calendar */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <StudySessionForm onSuccess={() => {
          loadProfile();
          loadRecentSessions();
        }} />
        <StudyCalendar />
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Quick Actions
          </CardTitle>
          <CardDescription>Get started with your learning goals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="h-24 flex-col gap-2" variant="outline">
              <Plus className="h-6 w-6" />
              <span>Create Roadmap</span>
            </Button>

            <Button className="h-24 flex-col gap-2" variant="outline">
              <Calendar className="h-6 w-6" />
              <span>View Calendar</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;
