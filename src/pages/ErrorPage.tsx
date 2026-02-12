import { useRouteError, Link } from 'react-router'
import { AlertTriangle, Home } from 'lucide-react'
import { Button } from '../components/ui/Button'

export default function ErrorPage() {
  const error = useRouteError() as { message?: string; statusText?: string }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="text-center">
        <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
          <AlertTriangle className="w-8 h-8 text-red-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h1>
        <p className="text-gray-600 mb-8">
          {error?.message || error?.statusText || 'An unexpected error occurred.'}
        </p>
        <Link to="/">
          <Button>
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  )
}
