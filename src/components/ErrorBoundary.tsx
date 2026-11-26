import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application rendering failed:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="status-page" role="alert">
          <h1>משהו השתבש</h1>
          <p>אירעה שגיאה בטעינת האפליקציה. אפשר לנסות לטעון את הדף מחדש.</p>
          <button className="button" onClick={() => window.location.reload()}>
            טעינה מחדש
          </button>
        </main>
      )
    }

    return this.props.children
  }
}
