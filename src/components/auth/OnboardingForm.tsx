import { useState } from 'react'
import { AnimatedForm } from './AnimatedForm'

// Mock auth store hook for demonstration
const useAuthStore = () => {
  const [userProfile, setUserProfile] = useState({
    name: '',
    username: '',
    dateOfBirth: ''
  })

  return {
    updateProfile: (profile: any) => {
      setUserProfile({ ...userProfile, ...profile })
    },
    userProfile
  }
}

export function OnboardingForm() {
  const { updateProfile, userProfile } = useAuthStore()
  const [name, setName] = useState(userProfile?.name || '')
  const [username, setUsername] = useState(userProfile?.username || '')
  const [dateOfBirth, setDateOfBirth] = useState(userProfile?.dateOfBirth || '')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent | React.MouseEvent) => {
    event.preventDefault()
    setError('')

    if (!name.trim() || !username.trim() || !dateOfBirth.trim()) {
      setError('Please fill in all required fields')
      return
    }

    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      updateProfile({
        name,
        username,
        dateOfBirth
      })

      console.log('Profile updated:', { name, username, dateOfBirth })
      // In a real app, you might redirect or show success message
    } catch (error) {
      setError('Failed to update profile. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const fields = [
    {
      label: 'Full Name',
      type: 'text' as const,
      placeholder: 'Enter your full name',
      required: true,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value),
      value: name
    },
    {
      label: 'Username',
      type: 'text' as const,
      placeholder: 'Choose a username',
      required: true,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value),
      value: username
    },
    {
      label: 'Date of Birth',
      type: 'text' as const,
      placeholder: 'MM/DD/YYYY',
      required: true,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setDateOfBirth(e.target.value),
      value: dateOfBirth
    }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      <AnimatedForm
        header="Complete Your Profile"
        subHeader="Please provide some basic information to get started."
        fields={fields}
        submitButton={isLoading ? "Updating Profile..." : "Complete Profile"}
        errorField={error}
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </div>
  )
}