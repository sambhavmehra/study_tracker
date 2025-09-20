import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { auth } from '@/lib/firebase'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
  onAuthStateChanged,
  User,
  UserCredential,
  sendPasswordResetEmail
} from 'firebase/auth'

interface UserProfile {
  name: string
  username: string
  dateOfBirth: string
  contactInfo: string
  class?: string
  year?: string
  university?: string
  learningPreferences: string[]
  points: number
  level: number
  streak: number
  lastStudyDate: string | null
}

interface AuthState {
  isAuthenticated: boolean
  user: User | null
  userProfile: UserProfile | null
  isLoading: boolean

  // Actions - LOGIN ONLY (no signup from login context)
  signIn: (email: string, password: string) => Promise<void>
  sendVerificationEmail: () => Promise<void>
  sendPasswordReset: (email: string) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (profile: Partial<UserProfile>) => void
  addPoints: (points: number) => void
  updateStreak: () => void
  setLoading: (loading: boolean) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      userProfile: null,
      isLoading: false,

      signIn: async (email: string, password: string) => {
        set({ isLoading: true })
        try {
          const result: UserCredential = await signInWithEmailAndPassword(auth, email, password)
          set({
            isAuthenticated: true,
            user: result.user,
            isLoading: false
          })

          // Initialize user profile if first time
          if (!get().userProfile) {
            set({
              userProfile: {
                name: result.user.displayName || '',
                username: '',
                dateOfBirth: '',
                contactInfo: email,
                learningPreferences: [],
                points: 0,
                level: 1,
                streak: 0,
                lastStudyDate: null
              }
            })
          }
        } catch (error) {
          console.error('Failed to sign in:', error)
          set({ isLoading: false })
          throw error
        }
      },

      sendVerificationEmail: async () => {
        const user = get().user
        if (user && !user.emailVerified) {
          try {
            await sendEmailVerification(user)
          } catch (error) {
            console.error('Failed to send verification email:', error)
            throw error
          }
        }
      },

      sendPasswordReset: async (email: string) => {
        try {
          await sendPasswordResetEmail(auth, email)
        } catch (error) {
          console.error('Failed to send password reset:', error)
          throw error
        }
      },

      logout: async () => {
        try {
          await signOut(auth)
          set({
            isAuthenticated: false,
            user: null,
            userProfile: null
          })
        } catch (error) {
          console.error('Failed to logout:', error)
          throw error
        }
      },

      updateProfile: (profile: Partial<UserProfile>) => {
        set(state => ({
          userProfile: state.userProfile
            ? { ...state.userProfile, ...profile }
            : null
        }))
      },

      addPoints: (points: number) => {
        set(state => {
          if (!state.userProfile) return state

          const newPoints = state.userProfile.points + points
          const newLevel = Math.floor(newPoints / 100) + 1

          return {
            userProfile: {
              ...state.userProfile,
              points: newPoints,
              level: newLevel
            }
          }
        })
      },

      updateStreak: () => {
        const today = new Date().toISOString().split('T')[0]
        const state = get()

        if (!state.userProfile) return

        const lastStudy = state.userProfile.lastStudyDate

        if (!lastStudy) {
          // First time studying
          set(state => ({
            userProfile: state.userProfile ? {
              ...state.userProfile,
              streak: 1,
              lastStudyDate: today
            } : null
          }))
        } else {
          const lastDate = new Date(lastStudy)
          const currentDate = new Date(today)
          const daysDiff = Math.floor((currentDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24))

          if (daysDiff === 1) {
            // Consecutive day
            set(state => ({
              userProfile: state.userProfile ? {
                ...state.userProfile,
                streak: state.userProfile.streak + 1,
                lastStudyDate: today
              } : null
            }))
          } else if (daysDiff > 1) {
            // Streak broken
            set(state => ({
              userProfile: state.userProfile ? {
                ...state.userProfile,
                streak: 1,
                lastStudyDate: today
              } : null
            }))
          }
          // If daysDiff === 0, already studied today, no change
        }
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },

      toggleMode: () => {
        set((state: AuthState) => ({  }))
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        userProfile: state.userProfile
      })
    }
  )
)

// Listen to Firebase auth state changes
onAuthStateChanged(auth, (firebaseUser) => {
  if (firebaseUser) {
    useAuthStore.setState({ isAuthenticated: true, user: firebaseUser })
  } else {
    useAuthStore.setState({ isAuthenticated: false, user: null })
  }
})
