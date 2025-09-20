import { create } from 'zustand';
import { persist } from 'zustand/middleware';
// Note: Database integration will be added when needed

export interface UserProfile {
  email: string;
  name: string;
  date_of_birth: string;
  contact: string;
  preferences: {
    subjects: string[];
    contentTypes: string[];
    difficulty: string;
    reminderTime: string;
    studyGoal: number; // minutes per day
  };
  stats: {
    total_points: number;
    level: number;
    current_streak: number;
    longest_streak: number;
    study_time: number; // total minutes
    sessions_completed: number;
    last_study_date: string;
  };
  created_at: string;
  updated_at: string;

  // Legacy compatibility fields
  current_level: number;
  total_points: number;
  current_streak: number;
  longest_streak: number;
  daily_goal_minutes: number;
}

export interface StudySession {
  study_date: string;
  duration: number;
  topics: string[];
  points: number;
  notes: string;
  created_at: string;
}

interface ProfileState {
  profile: UserProfile | null;
  recentSessions: StudySession[];
  isLoading: boolean;

  // Actions
  loadProfile: (email?: string) => Promise<void>;
  createProfile: (profileData: Partial<UserProfile>) => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  createStudySession: (session: Omit<StudySession, 'created_at'>) => Promise<void>;
  addStudySession: (session: any) => Promise<void>; // Legacy compatibility
  loadRecentSessions: () => Promise<void>;
  calculateStreak: () => Promise<void>;
  addPoints: (points: number) => Promise<void>;
  updateLevel: () => void;
}

const POINTS_PER_LEVEL = 100;

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      profile: null,
      recentSessions: [],
      isLoading: false,

      loadProfile: async (email?: string) => {
        set({ isLoading: true });
        try {
          // For now, create a default profile if none exists
          const defaultProfile: UserProfile = {
            email: email || 'user@example.com',
            name: 'Learner',
            date_of_birth: '1990-01-01',
            contact: '',
            preferences: {
              subjects: ['Getting Started'],
              contentTypes: ['Video', 'Text'],
              difficulty: 'Beginner',
              reminderTime: '09:00',
              studyGoal: 30
            },
            stats: {
              total_points: 0,
              level: 1,
              current_streak: 0,
              longest_streak: 0,
              study_time: 0,
              sessions_completed: 0,
              last_study_date: ''
            },
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            // Legacy compatibility
            current_level: 1,
            total_points: 0,
            current_streak: 0,
            longest_streak: 0,
            daily_goal_minutes: 30
          };

          set({ profile: defaultProfile });
        } catch (error) {
          console.error('Failed to load profile:', error);
        } finally {
          set({ isLoading: false });
        }
      },

      createProfile: async (profileData) => {
        set({ isLoading: true });
        try {
          const newProfile: UserProfile = {
            email: profileData.email || 'user@example.com',
            name: profileData.name || 'Learner',
            date_of_birth: profileData.date_of_birth || '1990-01-01',
            contact: profileData.contact || '',
            preferences: {
              subjects: profileData.preferences?.subjects || [],
              contentTypes: profileData.preferences?.contentTypes || [],
              difficulty: profileData.preferences?.difficulty || 'Beginner',
              reminderTime: profileData.preferences?.reminderTime || '09:00',
              studyGoal: profileData.preferences?.studyGoal || 30
            },
            stats: {
              total_points: 0,
              level: 1,
              current_streak: 0,
              longest_streak: 0,
              study_time: 0,
              sessions_completed: 0,
              last_study_date: ''
            },
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            // Legacy compatibility
            current_level: 1,
            total_points: 0,
            current_streak: 0,
            longest_streak: 0,
            daily_goal_minutes: profileData.preferences?.studyGoal || 30
          };

          set({ profile: newProfile });
        } catch (error) {
          console.error('Failed to create profile:', error);
        } finally {
          set({ isLoading: false });
        }
      },

      updateProfile: async (updates) => {
        const { profile } = get();
        if (!profile) return;

        set({ isLoading: true });
        try {
          const updatedProfile = {
            ...profile,
            ...updates,
            updated_at: new Date().toISOString()
          };

          // Sync legacy fields
          if (updatedProfile.stats) {
            updatedProfile.current_level = updatedProfile.stats.level;
            updatedProfile.total_points = updatedProfile.stats.total_points;
            updatedProfile.current_streak = updatedProfile.stats.current_streak;
            updatedProfile.longest_streak = updatedProfile.stats.longest_streak;
          }
          if (updatedProfile.preferences) {
            updatedProfile.daily_goal_minutes = updatedProfile.preferences.studyGoal;
          }

          set({ profile: updatedProfile });
        } catch (error) {
          console.error('Failed to update profile:', error);
        } finally {
          set({ isLoading: false });
        }
      },

      createStudySession: async (sessionData) => {
        set({ isLoading: true });
        try {
          const session: StudySession = {
            ...sessionData,
            created_at: new Date().toISOString()
          };

          // Update profile stats
          const { profile, addPoints } = get();
          if (profile) {
            const updatedStats = {
              ...profile.stats,
              study_time: profile.stats.study_time + session.duration,
              sessions_completed: profile.stats.sessions_completed + 1,
              last_study_date: session.study_date
            };

            await get().updateProfile({ stats: updatedStats });
            await addPoints(session.points);
            await get().calculateStreak();
          }

          // Add to recent sessions
          set(state => ({
            recentSessions: [session, ...state.recentSessions].slice(0, 10)
          }));

        } catch (error) {
          console.error('Failed to create study session:', error);
        } finally {
          set({ isLoading: false });
        }
      },

      // Legacy compatibility method
      addStudySession: async (sessionData) => {
        const session = {
          study_date: sessionData.study_date,
          duration: sessionData.duration_minutes,
          topics: sessionData.topics_studied || [],
          points: sessionData.points_earned,
          notes: sessionData.notes || ''
        };
        await get().createStudySession(session);
      },

      loadRecentSessions: async () => {
        // For now, return empty array - will be populated when sessions are created
      },

      calculateStreak: async () => {
        const { profile } = get();
        if (!profile) return;

        // For now, just increment streak if studying today
        const today = new Date().toISOString().split('T')[0];
        const lastStudyDate = profile.stats.last_study_date;

        if (lastStudyDate === today) {
          // Already studied today, don't change streak
          return;
        }

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        let newStreak = 1; // At least 1 since we're studying today
        if (lastStudyDate === yesterdayStr) {
          newStreak = profile.stats.current_streak + 1;
        }

        const updatedStats = {
          ...profile.stats,
          current_streak: newStreak,
          longest_streak: Math.max(newStreak, profile.stats.longest_streak)
        };

        await get().updateProfile({ stats: updatedStats });
      },

      addPoints: async (points) => {
        const { profile, updateLevel } = get();
        if (!profile) return;

        const newTotalPoints = profile.stats.total_points + points;
        const updatedStats = {
          ...profile.stats,
          total_points: newTotalPoints
        };

        await get().updateProfile({ stats: updatedStats });
        updateLevel();
      },

      updateLevel: () => {
        const { profile } = get();
        if (!profile) return;

        const newLevel = Math.floor(profile.stats.total_points / POINTS_PER_LEVEL) + 1;
        if (newLevel !== profile.stats.level) {
          const updatedStats = {
            ...profile.stats,
            level: newLevel
          };
          get().updateProfile({ stats: updatedStats });
        }
      }
    }),
    {
      name: 'profile-storage',
      partialize: (state) => ({
        profile: state.profile,
        recentSessions: state.recentSessions
      })
    }
  )
);
