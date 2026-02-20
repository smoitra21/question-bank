import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getQuestionById } from '@/lib/db'
import { updateQuestionAction } from '@/lib/actions'
import QuestionForm from '@/app/components/QuestionForm'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function EditQuestionPage({ params }: PageProps) {
  const { id } = await params
  const question = getQuestionById(parseInt(id))

  if (!question) notFound()

  const onSubmit = async (formData: FormData) => {
    'use server'
    return updateQuestionAction(question.id, formData)
  }

  return (
    <div className="animate-in" style={{ maxWidth: 720, margin: '0 auto' }}>
      <div style={{ marginBottom: '1.75rem' }}>
        <Link href={`/questions/${question.id}`} style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: 4, marginBottom: '1rem' }}>
          ← Back to question
        </Link>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>
          Edit Question
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 500 }}>
          {question.title}
        </p>
      </div>

      <div className="card" style={{ padding: '1.75rem' }}>
        <QuestionForm question={question} onSubmit={onSubmit} />
      </div>
    </div>
  )
}
