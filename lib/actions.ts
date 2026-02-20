'use server'

import { revalidatePath } from 'next/cache'
import { createQuestion, updateQuestion, deleteQuestion } from './db'

export async function createQuestionAction(formData: FormData) {
  const data = {
    title: formData.get('title') as string,
    content: formData.get('content') as string,
    category: formData.get('category') as string,
    difficulty: formData.get('difficulty') as 'Easy' | 'Medium' | 'Hard',
    tags: formData.get('tags') as string,
    answer: (formData.get('answer') as string) || null,
    explanation: (formData.get('explanation') as string) || null,
  }
  const question = createQuestion(data)
  revalidatePath('/')
  return { success: true, question }
}

export async function updateQuestionAction(id: number, formData: FormData) {
  const data = {
    title: formData.get('title') as string,
    content: formData.get('content') as string,
    category: formData.get('category') as string,
    difficulty: formData.get('difficulty') as 'Easy' | 'Medium' | 'Hard',
    tags: formData.get('tags') as string,
    answer: (formData.get('answer') as string) || null,
    explanation: (formData.get('explanation') as string) || null,
  }
  const question = updateQuestion(id, data)
  revalidatePath('/')
  revalidatePath(`/questions/${id}`)
  return { success: true, question }
}

export async function deleteQuestionAction(id: number) {
  const success = deleteQuestion(id)
  revalidatePath('/')
  return { success }
}
