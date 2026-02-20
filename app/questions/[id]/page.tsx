import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getQuestionById } from '@/lib/db'
import DeleteButton from './DeleteButton'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{ id: string }>
}

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const cls = difficulty === 'Easy' ? 'badge-easy' : difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'
  return <span className={cls}>{difficulty}</span>
}

export default async function QuestionDetailPage({ params }: PageProps) {
  const { id } = await params
  const question = getQuestionById(parseInt(id))

  if (!question) notFound()

  const tags = question.tags.split(',').filter(Boolean).map(t => t.trim())
  const createdAt = new Date(question.createdAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  })

  return (
    <div className="animate-in" style={{ maxWidth: 800, margin: '0 auto' }}>
      <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: 4, marginBottom: '1.5rem' }}>
        ← Back to questions
      </Link>

      {/* Header card */}
      <div className="card" style={{ padding: '1.75rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span style={{
              background: 'var(--bg-elevated)', color: 'var(--accent)', border: '1px solid var(--border)',
              padding: '0.2rem 0.7rem', borderRadius: 100, fontSize: '0.75rem', fontWeight: 600
            }}>{question.category}</span>
            <DifficultyBadge difficulty={question.difficulty} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link href={`/questions/${question.id}/edit`} className="btn-secondary" style={{ textDecoration: 'none', padding: '0.375rem 0.875rem', fontSize: '0.8rem' }}>
              Edit
            </Link>
            <DeleteButton id={question.id} />
          </div>
        </div>

        <h1 style={{ fontSize: '1.35rem', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.35, marginBottom: '1rem' }}>
          {question.title}
        </h1>

        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, fontSize: '0.9rem', marginBottom: '1.25rem' }}>
          {question.content}
        </p>

        {tags.length > 0 && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {tags.map(tag => (
              <span key={tag} style={{
                background: 'var(--bg-elevated)', color: 'var(--text-muted)',
                border: '1px solid var(--border)', padding: '0.2rem 0.6rem',
                borderRadius: 4, fontSize: '0.7rem', fontFamily: '"DM Mono", monospace'
              }}>{tag}</span>
            ))}
          </div>
        )}

        <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: '"DM Mono", monospace' }}>
          Added {createdAt} · #{question.id}
        </div>
      </div>

      {/* Answer */}
      {question.answer && (
        <div className="card" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '0.875rem' }}>
            <div style={{ width: 4, height: 18, background: 'var(--easy)', borderRadius: 2 }} />
            <h2 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--easy)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Answer
            </h2>
          </div>
          <p style={{ color: 'var(--text-primary)', lineHeight: 1.65, fontSize: '0.9rem' }}>
            {question.answer}
          </p>
        </div>
      )}

      {/* Explanation */}
      {question.explanation && (
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '0.875rem' }}>
            <div style={{ width: 4, height: 18, background: 'var(--accent)', borderRadius: 2 }} />
            <h2 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Detailed Explanation
            </h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.9rem' }}>
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  )
}
