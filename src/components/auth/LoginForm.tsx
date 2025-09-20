import { useState } from 'react'
import { AnimatedForm } from './AnimatedForm.tsx'

// Mock auth store hook for demonstration - LOGIN ONLY
const useAuthStore = () => {
  const [isLoading, setIsLoading] = useState(false)

  return {
    signIn: async (email: string, password: string) => {
      setIsLoading(true)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsLoading(false)
      if (email === 'demo@example.com' && password === 'password') {
        return true
      }
      throw new Error('Invalid credentials')
    },
    isLoading
  }
}

export function LoginForm() {
  const { signIn, isLoading } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event: React.FormEvent | React.MouseEvent) => {
    event.preventDefault()
    setError('')

    try {
      // Only allow login - no account creation
      await signIn(email, password)
    } catch (error: any) {
      setError(error.message || 'Invalid email or password')
    }
  }

  const loginFields = [
    {
      label: 'Email',
      type: 'email' as const,
      placeholder: 'Enter your email',
      required: true,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
      value: email
    },
    {
      label: 'Password',
      type: 'password' as const,
      placeholder: 'Enter your password',
      required: true,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value),
      value: password
    }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      <div className="w-full max-w-md mx-auto">
        <AnimatedForm
          header="Sign In"
          subHeader="Welcome back! Please sign in to your account."
          fields={loginFields}
          submitButton={isLoading ? "Signing in..." : "Sign In"}
          errorField={error}
          onSubmit={handleSubmit}
          googleLogin="Continue with Google"
          isLoading={isLoading}
        />

        {/* Removed signup toggle - only login functionality */}
      </div>
    </div>
  )
}
