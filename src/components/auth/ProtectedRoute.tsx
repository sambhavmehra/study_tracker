import { ReactNode } from 'react'
import { useAuthStore } from '@/store/auth-store'
import { LoginForm } from './LoginForm'
import { OnboardingForm } from './OnboardingForm'

interface ProtectedRouteProps {
  children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, userProfile } = useAuthStore()

  // Show login form if not authenticated
  if (!isAuthenticated) {
    return <LoginForm />
  }

  // Show onboarding only for completely new users (no profile at all)
  // Allow access to dashboard even with incomplete profile
  if (!userProfile) {
    return <OnboardingForm />
  }

  // Show protected content - user can access dashboard and complete profile later
  return <>{children}</>
}
