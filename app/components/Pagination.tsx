'use client'

import { useRouter, useSearchParams } from 'next/navigation'

interface PaginationProps {
  currentPage: number
  totalPages: number
  total: number
  pageSize: number
}

export default function Pagination({ currentPage, totalPages, total, pageSize }: PaginationProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', page.toString())
    router.push(`/?${params.toString()}`)
  }

  const start = (currentPage - 1) * pageSize + 1
  const end = Math.min(currentPage * pageSize, total)

  const pages: (number | '...')[] = []
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i)
  } else {
    pages.push(1)
    if (currentPage > 3) pages.push('...')
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) pages.push(i)
    if (currentPage < totalPages - 2) pages.push('...')
    pages.push(totalPages)
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: '"DM Mono", monospace' }}>
        {start}–{end} of {total} questions
      </span>

      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="btn-secondary"
          style={{ padding: '0.375rem 0.75rem', opacity: currentPage === 1 ? 0.4 : 1, cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
        >
          ←
        </button>

        {pages.map((page, i) =>
          page === '...' ? (
            <span key={`dots-${i}`} style={{ color: 'var(--text-muted)', padding: '0 4px', fontSize: '0.875rem' }}>…</span>
          ) : (
            <button
              key={page}
              onClick={() => goToPage(page as number)}
              style={{
                width: 36, height: 36,
                borderRadius: 8,
                border: page === currentPage ? 'none' : '1px solid var(--border)',
                background: page === currentPage ? 'var(--accent)' : 'transparent',
                color: page === currentPage ? 'white' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: page === currentPage ? 600 : 400,
                fontFamily: '"Syne", sans-serif',
                transition: 'all 0.15s',
              }}
            >
              {page}
            </button>
          )
        )}

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="btn-secondary"
          style={{ padding: '0.375rem 0.75rem', opacity: currentPage === totalPages ? 0.4 : 1, cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
        >
          →
        </button>
      </div>
    </div>
  )
}
