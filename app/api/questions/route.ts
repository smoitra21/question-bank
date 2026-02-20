import { NextRequest, NextResponse } from 'next/server'
import { getQuestions, createQuestion } from '@/lib/db'

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams
  const result = getQuestions({
    search: sp.get('search') || '',
    category: sp.get('category') || '',
    difficulty: sp.get('difficulty') || '',
    page: parseInt(sp.get('page') || '1', 10),
    pageSize: parseInt(sp.get('pageSize') || '8', 10),
  })
  return NextResponse.json(result)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { title, content, category, difficulty, tags, answer, explanation } = body
    if (!title || !content || !category || !difficulty) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }
    const question = createQuestion({ title, content, category, difficulty, tags: tags || '', answer, explanation })
    return NextResponse.json(question, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create question' }, { status: 500 })
  }
}
