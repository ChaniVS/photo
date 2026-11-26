import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="status-page" aria-labelledby="page-title">
      <p className="eyebrow">404</p>
      <h1 id="page-title">העמוד לא נמצא</h1>
      <Link className="button button--primary" to="/">
        חזרה לעמוד הראשי
      </Link>
    </section>
  )
}
