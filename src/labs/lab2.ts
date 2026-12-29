// Lab 2 建数据模型与工具类型

// 观影清单的数据模型
export interface Movie {
  id: number
  title: string
  year: number
  rating: number
  watched: boolean
}

// 新增表单用：不含 id 和 watched
export type MovieDraft = Omit<Movie, 'id' | 'watched'>

// 列表摘要用：只要 title 和 year
export type MovieSummary = Pick<Movie, 'title' | 'year'>

// 故意写错以验证约束：id 必须是 number
// @ts-expect-error id 应为数字，写字符串应报错
export const badMovie: Movie = { id: '1', title: 'x', year: 2000, rating: 8, watched: false }

// MovieDraft 不允许出现 id 和 watched
// @ts-expect-error MovieDraft 不含 id 字段
export const badDraft: MovieDraft = { id: 1, title: 'x', year: 2000, rating: 8 }
// @ts-expect-error MovieDraft 不含 watched 字段
export const badDraft2: MovieDraft = { title: 'x', year: 2000, rating: 8, watched: false }

// 返回已看过的影片
export function filterWatched(list: Movie[]): Movie[] {
  return list.filter((m) => m.watched)
}

// 按评分从高到低排序，先复制再排，避免改动原数组
export function sortByRating(list: Movie[]): Movie[] {
  return [...list].sort((a, b) => b.rating - a.rating)
}
