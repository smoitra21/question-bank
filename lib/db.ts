import fs from 'fs'
import path from 'path'

const DB_PATH = path.join(process.cwd(), 'prisma', 'db.json')

export interface Question {
  id: number
  title: string
  content: string
  category: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  tags: string
  answer: string | null
  explanation: string | null
  createdAt: string
  updatedAt: string
}

interface DB {
  questions: Question[]
  nextId: number
}

function readDB(): DB {
  if (!fs.existsSync(DB_PATH)) {
    return { questions: [], nextId: 1 }
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'))
}

function writeDB(db: DB) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2))
}

export interface PaginatedQuestions {
  questions: Question[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface QuestionFilters {
  search?: string
  category?: string
  difficulty?: string
  page?: number
  pageSize?: number
}

export function getQuestions(filters: QuestionFilters = {}): PaginatedQuestions {
  const db = readDB()
  const { search = '', category = '', difficulty = '', page = 1, pageSize = 6 } = filters

  let filtered = [...db.questions].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  if (search) {
    const s = search.toLowerCase()
    filtered = filtered.filter(q =>
      q.title.toLowerCase().includes(s) ||
      q.content.toLowerCase().includes(s) ||
      q.tags.toLowerCase().includes(s)
    )
  }
  if (category) filtered = filtered.filter(q => q.category === category)
  if (difficulty) filtered = filtered.filter(q => q.difficulty === difficulty)

  const total = filtered.length
  const offset = (page - 1) * pageSize
  const questions = filtered.slice(offset, offset + pageSize)

  return { questions, total, page, pageSize, totalPages: Math.max(1, Math.ceil(total / pageSize)) }
}

export function getQuestionById(id: number): Question | null {
  const db = readDB()
  return db.questions.find(q => q.id === id) ?? null
}

export function createQuestion(data: Omit<Question, 'id' | 'createdAt' | 'updatedAt'>): Question {
  const db = readDB()
  const now = new Date().toISOString()
  const question: Question = { ...data, id: db.nextId++, createdAt: now, updatedAt: now }
  db.questions.push(question)
  writeDB(db)
  return question
}

export function updateQuestion(id: number, data: Partial<Omit<Question, 'id' | 'createdAt' | 'updatedAt'>>): Question | null {
  const db = readDB()
  const idx = db.questions.findIndex(q => q.id === id)
  if (idx === -1) return null
  db.questions[idx] = { ...db.questions[idx], ...data, updatedAt: new Date().toISOString() }
  writeDB(db)
  return db.questions[idx]
}

export function deleteQuestion(id: number): boolean {
  const db = readDB()
  const idx = db.questions.findIndex(q => q.id === id)
  if (idx === -1) return false
  db.questions.splice(idx, 1)
  writeDB(db)
  return true
}

export function getCategories(): string[] {
  const db = readDB()
  return [...new Set(db.questions.map(q => q.category))].sort()
}
