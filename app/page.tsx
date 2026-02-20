import { getQuestions, getCategories } from '@/lib/db'
import Link from 'next/link'
import { Suspense } from 'react'
import FilterBar from './components/FilterBar'
import Pagination from './components/Pagination'
import QuestionCard from './components/QuestionCard'

interface SearchParams { search?: string; category?: string; difficulty?: string; page?: string }

export default async function Home({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams
  const page = parseInt(sp.page || '1', 10)
  const pageSize = 8

  const { questions, total, totalPages } = getQuestions({
    search: sp.search || '',
    category: sp.category || '',
    difficulty: sp.difficulty || '',
    page,
    pageSize,
  })
  const categories = getCategories()

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>
            Question Bank
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {total} questions · .NET, React, Next.js, SQL Server & more
          </p>
        </div>
        <Link href="/questions/new">
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>+</span>
            New Question
          </button>
        </Link>
      </div>

      {/* Filters */}
      <Suspense>
        <FilterBar
          categories={categories}
          currentSearch={sp.search || ''}
          currentCategory={sp.category || ''}
          currentDifficulty={sp.difficulty || ''}
          total={total}
        />
      </Suspense>

      {/* Grid */}
      {questions.length === 0 ? (
        <div className="card" style={{ padding: '4rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔍</div>
          <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>No questions found.</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 4 }}>Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
          {questions.map(q => <QuestionCard key={q.id} question={q} />)}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <Suspense>
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            total={total}
            pageSize={pageSize}
          />
        </Suspense>
      )}
    </div>
  )
}
