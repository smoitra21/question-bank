import { createQuestionAction } from '@/lib/actions'
import QuestionForm from '@/app/components/QuestionForm'

export default function NewQuestionPage() {
  return (
    <div className="animate-in" style={{ maxWidth: 720, margin: '0 auto' }}>
      <div style={{ marginBottom: '1.75rem' }}>
        <a href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: 4, marginBottom: '1rem' }}>
          ← Back to questions
        </a>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>
          New Question
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          Add a question to your bank
        </p>
      </div>

      <div className="card" style={{ padding: '1.75rem' }}>
        <QuestionForm onSubmit={createQuestionAction} />
      </div>
    </div>
  )
}
