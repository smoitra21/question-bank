'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Question } from '@/lib/db'

interface QuestionFormProps {
  question?: Question
  onSubmit: (formData: FormData) => Promise<{ success: boolean }>
}

const CATEGORIES = ['JavaScript', 'TypeScript', 'React', 'Next.js', 'C#', 'SQL', 'ASP.NET', 'General']
const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

export default function QuestionForm({ question, onSubmit }: QuestionFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    startTransition(async () => {
      try {
        const result = await onSubmit(formData)
        if (result.success) {
          router.push('/')
        }
      } catch (err) {
        setError('Something went wrong. Please try again.')
        console.error(err)
      }
    })
  }

  const fieldStyle = { marginBottom: '1.25rem' }

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div style={{
          background: 'var(--hard-bg)', border: '1px solid rgba(239,68,68,0.3)',
          borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1.25rem',
          color: 'var(--hard)', fontSize: '0.875rem'
        }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        {/* Category */}
        <div style={fieldStyle}>
          <label className="label">Category *</label>
          <select name="category" className="input" defaultValue={question?.category || ''} required>
            <option value="">Select category...</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Difficulty */}
        <div style={fieldStyle}>
          <label className="label">Difficulty *</label>
          <select name="difficulty" className="input" defaultValue={question?.difficulty || ''} required>
            <option value="">Select difficulty...</option>
            {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      {/* Title */}
      <div style={fieldStyle}>
        <label className="label">Question Title *</label>
        <input
          name="title"
          className="input"
          placeholder="e.g. What is the difference between == and === in JavaScript?"
          defaultValue={question?.title || ''}
          required
        />
      </div>

      {/* Content */}
      <div style={fieldStyle}>
        <label className="label">Full Question / Description *</label>
        <textarea
          name="content"
          className="input"
          style={{ minHeight: 100, resize: 'vertical', lineHeight: 1.5 }}
          placeholder="Provide more context or details about the question..."
          defaultValue={question?.content || ''}
          required
        />
      </div>

      {/* Tags */}
      <div style={fieldStyle}>
        <label className="label">Tags</label>
        <input
          name="tags"
          className="input"
          placeholder="javascript, equality, operators (comma-separated)"
          defaultValue={question?.tags || ''}
        />
        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.375rem', fontFamily: '"DM Mono", monospace' }}>
          Separate tags with commas
        </p>
      </div>

      {/* Answer */}
      <div style={fieldStyle}>
        <label className="label">Answer</label>
        <textarea
          name="answer"
          className="input"
          style={{ minHeight: 80, resize: 'vertical', lineHeight: 1.5 }}
          placeholder="The concise answer to this question..."
          defaultValue={question?.answer || ''}
        />
      </div>

      {/* Explanation */}
      <div style={fieldStyle}>
        <label className="label">Detailed Explanation</label>
        <textarea
          name="explanation"
          className="input"
          style={{ minHeight: 120, resize: 'vertical', lineHeight: 1.5 }}
          placeholder="In-depth explanation, examples, code snippets..."
          defaultValue={question?.explanation || ''}
        />
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: '0.5rem', borderTop: '1px solid var(--border)', marginTop: '0.5rem' }}>
        <button type="button" className="btn-secondary" onClick={() => router.back()}>
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={isPending}>
          {isPending ? 'Saving...' : question ? 'Update Question' : 'Add Question'}
        </button>
      </div>
    </form>
  )
}
