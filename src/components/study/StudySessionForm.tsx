import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  Plus, 
  X, 
  BookOpen, 
  Target,
  Calendar,
  Award
} from 'lucide-react';

interface StudySessionFormProps {
  onSuccess?: () => void;
  className?: string;
}

const StudySessionForm: React.FC<StudySessionFormProps> = ({ onSuccess, className }) => {
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    study_date: new Date().toISOString().split('T')[0],
    duration: '',
    topics: [] as string[],
    notes: ''
  });
  
  const [newTopic, setNewTopic] = useState('');

  const showToast = (title: string, description: string, variant: 'default' | 'destructive' = 'default') => {
    // Simple alert replacement for toast
    alert(`${title}: ${description}`);
  };

  const createStudySession = async (sessionData: any) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Study session created:', sessionData);
        resolve(sessionData);
      }, 1000);
    });
  };

  const handleSubmit = async () => {
    if (!formData.duration || formData.topics.length === 0) {
      showToast(
        "Missing Information",
        "Please fill in duration and at least one topic.",
        "destructive"
      );
      return;
    }

    const duration = parseInt(formData.duration);
    if (duration <= 0) {
      showToast(
        "Invalid Duration",
        "Please enter a valid study duration.",
        "destructive"
      );
      return;
    }

    setIsLoading(true);

    try {
      // Calculate points based on duration (1 point per 10 minutes)
      const points = Math.floor(duration / 10);
      
      await createStudySession({
        study_date: formData.study_date,
        duration: duration,
        topics: formData.topics,
        points: points,
        notes: formData.notes
      });

      showToast(
        "Study Session Recorded! 🎉",
        `You earned ${points} points for studying ${duration} minutes.`
      );

      // Reset form
      setFormData({
        study_date: new Date().toISOString().split('T')[0],
        duration: '',
        topics: [],
        notes: ''
      });
      
      onSuccess?.();
    } catch (error) {
      showToast(
        "Failed to Record Session",
        "Please try again.",
        "destructive"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const addTopic = () => {
    if (newTopic.trim() && !formData.topics.includes(newTopic.trim())) {
      setFormData({
        ...formData,
        topics: [...formData.topics, newTopic.trim()]
      });
      setNewTopic('');
    }
  };

  const removeTopic = (topic: string) => {
    setFormData({
      ...formData,
      topics: formData.topics.filter(t => t !== topic)
    });
  };

  const calculatePoints = () => {
    const duration = parseInt(formData.duration) || 0;
    return Math.floor(duration / 10);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTopic();
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          Record Study Session
        </CardTitle>
        <CardDescription>
          Log your study time to track progress and earn points
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Date and Duration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="study_date" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Study Date
              </Label>
              <Input
                id="study_date"
                type="date"
                value={formData.study_date}
                onChange={(e) => setFormData({ ...formData, study_date: e.target.value })}
                max={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="duration" className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Duration (minutes)
              </Label>
              <Input
                id="duration"
                type="number"
                min="1"
                max="600"
                placeholder="60"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              />
            </div>
          </div>

          {/* Points Preview */}
          {formData.duration && (
            <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
              <Award className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm text-blue-700 dark:text-blue-300">
                You'll earn <strong>{calculatePoints()} points</strong> for this session
              </span>
            </div>
          )}

          {/* Topics */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Topics Studied
            </Label>
            
            <div className="flex gap-2">
              <Input
                placeholder="Enter a topic (e.g., React Hooks, Calculus)"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button type="button" onClick={addTopic} size="sm" variant="outline">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            
            {formData.topics.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.topics.map((topic, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="flex items-center gap-1 pr-1"
                  >
                    {topic}
                    <button
                      type="button"
                      onClick={() => removeTopic(topic)}
                      className="ml-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full p-0.5 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="What did you learn? Any challenges or insights..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <Button 
            onClick={handleSubmit}
            disabled={isLoading || !formData.duration || formData.topics.length === 0}
            className="w-full"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Recording Session...
              </>
            ) : (
              <>
                <BookOpen className="h-4 w-4 mr-2" />
                Record Study Session
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudySessionForm;