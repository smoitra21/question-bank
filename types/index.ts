export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Question {
  id: number;
  title: string;
  content: string;
  category: string;
  difficulty: Difficulty;
  tags: string;
  answer?: string | null;
  explanation?: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface PaginatedResult {
  data: Question[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface QuestionFilters {
  search?: string;
  category?: string;
  difficulty?: string;
  page?: number;
  pageSize?: number;
}
