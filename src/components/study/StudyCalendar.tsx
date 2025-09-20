 import React, { useEffect, useState } from 'react';
import { useProfileStore } from '@/store/profile-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calendar,
  ChevronLeft,
  ChevronRight,
  Flame,
  Clock,
  BookOpen
} from 'lucide-react';

interface StudyCalendarProps {
  className?: string;
}

const StudyCalendar: React.FC<StudyCalendarProps> = ({ className }) => {
  const { recentSessions, loadRecentSessions } = useProfileStore();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  useEffect(() => {
    loadRecentSessions();
  }, [loadRecentSessions]);

  // Create a map of sessions by date for quick lookup
  const sessionsByDate = React.useMemo(() => {
    const map = new Map();
    recentSessions.forEach(session => {
      if (!map.has(session.study_date)) {
        map.set(session.study_date, []);
      }
      map.get(session.study_date).push(session);
    });
    return map;
  }, [recentSessions]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const formatDateKey = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const getDateInfo = (date: Date) => {
    const dateKey = formatDateKey(date);
    const sessions = sessionsByDate.get(dateKey) || [];
    const totalDuration = sessions.reduce((sum, session) => sum + session.duration, 0);
    const totalPoints = sessions.reduce((sum, session) => sum + session.points, 0);
    
    return {
      sessions: sessions.length,
      duration: totalDuration,
      points: totalPoints,
      hasStudy: sessions.length > 0
    };
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isFuture = (date: Date) => {
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    return date > today;
  };

  const selectedDateInfo = selectedDate ? sessionsByDate.get(selectedDate) || [] : [];

  const days = getDaysInMonth(currentDate);
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Study Calendar
            </CardTitle>
            <CardDescription>Track your daily study progress</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="font-semibold text-lg min-w-[140px] text-center">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </span>
            <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Day headers */}
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
          
          {/* Calendar days */}
          {days.map((day, index) => {
            if (!day) {
              return <div key={index} className="p-2" />;
            }
            
            const dateKey = formatDateKey(day);
            const dateInfo = getDateInfo(day);
            const isSelected = selectedDate === dateKey;
            const todayClass = isToday(day) ? 'border-primary border-2' : '';
            const futureClass = isFuture(day) ? 'opacity-50' : '';
            const selectedClass = isSelected ? 'bg-primary text-primary-foreground' : '';
            
            return (
              <button
                key={index}
                onClick={() => setSelectedDate(isSelected ? null : dateKey)}
                disabled={isFuture(day)}
                className={`
                  p-2 rounded-lg text-sm transition-all hover:bg-muted relative
                  ${todayClass} ${futureClass} ${selectedClass}
                  ${dateInfo.hasStudy ? 'bg-success/10 hover:bg-success/20' : ''}
                  disabled:cursor-not-allowed
                `}
              >
                <div className="text-center">
                  <div className="font-medium">{day.getDate()}</div>
                  {dateInfo.hasStudy && (
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <div className="w-1.5 h-1.5 bg-success rounded-full" />
                      {dateInfo.sessions > 1 && (
                        <span className="text-xs text-success font-medium">
                          {dateInfo.sessions}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 pt-4 border-t text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 border-2 border-primary rounded" />
            <span>Today</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-success/20 rounded" />
            <span>Study Day</span>
          </div>
          <div className="flex items-center gap-2">
            <Flame className="h-3 w-3 text-primary" />
            <span>Streak</span>
          </div>
        </div>

        {/* Selected Date Details */}
        {selectedDate && selectedDateInfo.length > 0 && (
          <Card className="mt-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">
                {new Date(selectedDate).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {selectedDateInfo.map((session, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{session.duration} minutes</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {session.topics.map((topic, topicIndex) => (
                        <Badge key={topicIndex} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                    {session.notes && (
                      <p className="text-sm text-muted-foreground">{session.notes}</p>
                    )}
                  </div>
                  <Badge variant="outline" className="ml-4">
                    +{session.points} pts
                  </Badge>
                </div>
              ))}
              
              <div className="flex items-center justify-between pt-2 border-t text-sm">
                <span>Session Summary:</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    {selectedDateInfo.length} session{selectedDateInfo.length !== 1 ? 's' : ''}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {selectedDateInfo.reduce((sum, s) => sum + s.duration, 0)} min
                  </span>
                  <Badge variant="default">
                    +{selectedDateInfo.reduce((sum, s) => sum + s.points, 0)} pts
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
};

export default StudyCalendar;