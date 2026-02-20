import Link from 'next/link'
import { Question } from '@/lib/db'

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const cls = difficulty === 'Easy' ? 'badge-easy' : difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'
  return <span className={cls}>{difficulty}</span>
}

function CategoryChip({ category }: { category: string }) {
  const colors: Record<string, string> = {
    'JavaScript': '#f7df1e',
    'React': '#61dafb',
    'Next.js': '#ffffff',
    'C#': '#9b4993',
    'SQL': '#ff6600',
  }
  const color = colors[category] || 'var(--accent)'
  return (
    <span style={{
      background: `${color}15`,
      color: color,
      border: `1px solid ${color}30`,
      padding: '0.2rem 0.6rem',
      borderRadius: 100,
      fontSize: '0.7rem',
      fontWeight: 600,
      fontFamily: '"DM Mono", monospace',
    }}>{category}</span>
  )
}

export default function QuestionCard({ question }: { question: Question }) {
  const tags = question.tags.split(',').filter(Boolean).map(t => t.trim())

  return (
    <Link href={`/questions/${question.id}`} style={{ textDecoration: 'none', display: 'block' }}>
      <div className="card card-interactive" style={{ padding: '1.25rem', cursor: 'pointer' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <CategoryChip category={question.category} />
            <DifficultyBadge difficulty={question.difficulty} />
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: '"DM Mono", monospace', flexShrink: 0 }}>
            #{question.id}
          </span>
        </div>

        <h3 style={{
          fontSize: '0.975rem',
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginBottom: '0.5rem',
          lineHeight: 1.4,
          letterSpacing: '-0.01em'
        }}>
          {question.title}
        </h3>

        <p style={{
          fontSize: '0.8rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.55,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          marginBottom: '0.875rem'
        }}>
          {question.content}
        </p>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {tags.slice(0, 4).map(tag => (
            <span key={tag} style={{
              background: 'var(--bg-elevated)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border)',
              padding: '0.15rem 0.5rem',
              borderRadius: 4,
              fontSize: '0.65rem',
              fontFamily: '"DM Mono", monospace',
            }}>{tag}</span>
          ))}
        </div>
      </div>
    </Link>
  )
}
