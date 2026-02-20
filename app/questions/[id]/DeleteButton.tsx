'use client'

import { useRouter } from 'next/navigation'
import { deleteQuestionAction } from '@/lib/actions'

export default function DeleteButton({ id }: { id: number }) {
  const router = useRouter()

  const handleDelete = async () => {
    if (!confirm('Delete this question? This cannot be undone.')) return
    const result = await deleteQuestionAction(id)
    if (result.success) router.push('/')
  }

  return (
    <button onClick={handleDelete} className="btn-danger" style={{ padding: '0.375rem 0.875rem', fontSize: '0.8rem' }}>
      Delete
    </button>
  )
}
