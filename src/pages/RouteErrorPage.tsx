import { useEffect } from 'react'
import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { Link } from 'react-router-dom'

export function RouteErrorPage() {
  const error = useRouteError()

  useEffect(() => {
    console.error('Route rendering failed:', error)
  }, [error])

  const message = isRouteErrorResponse(error)
    ? `שגיאה ${error.status}: ${error.statusText || 'לא ניתן לטעון את העמוד'}`
    : 'לא ניתן לטעון את העמוד כרגע.'

  return (
    <main className="status-page" role="alert">
      <h1>אירעה שגיאה</h1>
      <p>{message}</p>
      <Link className="button button--primary" to="/">
        חזרה לעמוד הראשי
      </Link>
    </main>
  )
}
