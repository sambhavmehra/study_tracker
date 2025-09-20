import { useState } from 'react'

interface FormField {
  label: string
  type: 'text' | 'email' | 'password'
  placeholder: string
  required: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  value?: string
}

interface AnimatedFormProps {
  header: string
  subHeader: string
  fields: FormField[]
  submitButton: string
  errorField?: string
  onSubmit: (e: React.FormEvent | React.MouseEvent) => void
  googleLogin?: string
  isLoading?: boolean
}

export const AnimatedForm = ({ 
  header, 
  subHeader, 
  fields, 
  submitButton, 
  errorField, 
  onSubmit, 
  googleLogin,
  isLoading = false
}: AnimatedFormProps) => {
  const [focusedField, setFocusedField] = useState<number | null>(null)

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault()
    onSubmit(e)
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 opacity-10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 opacity-10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative bg-white dark:bg-gray-800 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-8 transform transition-all duration-500 hover:shadow-3xl">
        {/* Header with slide-in animation */}
        <div className="text-center mb-8">
          <div className="relative">
            <h2 className="text-3xl font-bold text-blue-600 mb-3 animate-pulse">
              {header}
            </h2>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-blue-500 rounded-full"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-300 mt-4">
            {subHeader}
          </p>
        </div>

        <div className="space-y-6">
          {/* Animated form fields */}
          {fields.map((field: FormField, index: number) => (
            <div key={index} className="relative">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {field.label}
              </label>
              <div className="relative">
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                  value={field.value || ''}
                  onChange={field.onChange}
                  onFocus={() => setFocusedField(index)}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-4 py-3 rounded-xl border-2 bg-gray-50 dark:bg-gray-700 
                    text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
                    transition-all duration-300 ease-out transform
                    focus:outline-none focus:scale-105 focus:shadow-lg
                    ${focusedField === index 
                      ? 'border-blue-500 shadow-lg shadow-blue-500/25' 
                      : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                    }`}
                />
              </div>
            </div>
          ))}

          {/* Error message with shake animation */}
          {errorField && (
            <div className="relative">
              <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-800 rounded-xl p-3 animate-bounce">
                <p className="text-red-600 dark:text-red-400 text-sm text-center font-medium">
                  {errorField}
                </p>
              </div>
            </div>
          )}

          {/* Animated submit button */}
          <button
            type="button"
            disabled={isLoading}
            onClick={handleSubmit}
            className={`w-full py-3 px-6 rounded-xl font-semibold text-white relative overflow-hidden
              transform transition-all duration-300 ease-out
              bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700
              hover:scale-105 hover:shadow-xl
              focus:outline-none focus:ring-4 focus:ring-blue-300
              disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                {submitButton}
              </div>
            ) : (
              submitButton
            )}
          </button>

          {/* Divider with animation - only show if googleLogin is provided */}
          {googleLogin && (
            <>
              <div className="relative flex items-center my-6">
                <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                <span className="mx-4 text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-2">or</span>
                <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
              </div>

              {/* Google login button */}
              <button
                type="button"
                className="w-full py-3 px-6 rounded-xl border-2 border-gray-300 dark:border-gray-600 
                  bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600
                  text-gray-700 dark:text-gray-300 font-semibold
                  transform transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg
                  focus:outline-none focus:ring-4 focus:ring-gray-300
                  flex items-center justify-center gap-3"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                {googleLogin}
              </button>
            </>
          )}
        </div>

        {/* Bottom decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-b-2xl opacity-50"></div>
      </div>
    </div>
  )
}