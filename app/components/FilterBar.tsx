'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

interface FilterBarProps {
  categories: string[]
  currentSearch: string
  currentCategory: string
  currentDifficulty: string
  total: number
}

export default function FilterBar({ categories, currentSearch, currentCategory, currentDifficulty, total }: FilterBarProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const updateFilter = useCallback((key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    params.delete('page')
    router.push(`/?${params.toString()}`)
  }, [router, searchParams])

  const clearAll = () => router.push('/')

  const hasFilters = currentSearch || currentCategory || currentDifficulty

  return (
    <div style={{ marginBottom: '1.75rem' }}>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: '1 1 240px', minWidth: 200 }}>
          <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: 14 }}>🔍</span>
          <input
            className="input"
            style={{ paddingLeft: '2rem' }}
            placeholder="Search questions, tags..."
            defaultValue={currentSearch}
            onKeyDown={(e) => {
              if (e.key === 'Enter') updateFilter('search', (e.target as HTMLInputElement).value)
            }}
            onChange={(e) => {
              if (!e.target.value) updateFilter('search', '')
            }}
          />
        </div>

        {/* Category */}
        <select
          className="input"
          style={{ width: 'auto', minWidth: 140 }}
          value={currentCategory}
          onChange={(e) => updateFilter('category', e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        {/* Difficulty */}
        <select
          className="input"
          style={{ width: 'auto', minWidth: 140 }}
          value={currentDifficulty}
          onChange={(e) => updateFilter('difficulty', e.target.value)}
        >
          <option value="">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        {hasFilters && (
          <button onClick={clearAll} className="btn-secondary" style={{ whiteSpace: 'nowrap' }}>
            Clear filters
          </button>
        )}
      </div>

      {hasFilters && (
        <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {total} result{total !== 1 ? 's' : ''}
          </span>
          {currentSearch && (
            <span style={{ background: 'var(--accent-glow)', color: 'var(--accent)', border: '1px solid var(--accent)', borderRadius: 100, padding: '0.15rem 0.6rem', fontSize: '0.7rem' }}>
              "{currentSearch}"
            </span>
          )}
          {currentCategory && (
            <span style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: 100, padding: '0.15rem 0.6rem', fontSize: '0.7rem' }}>
              {currentCategory}
            </span>
          )}
          {currentDifficulty && (
            <span style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)', borderRadius: 100, padding: '0.15rem 0.6rem', fontSize: '0.7rem' }}>
              {currentDifficulty}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
