import type { Movie } from '../types/movie'

// 模拟异步接口：延迟 300ms 后返回影片列表，测试中会被 vi.mock 整体替换
export async function fetchMovies(): Promise<Movie[]> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return [
    { id: 1, title: '无间道', year: 2002 },
    { id: 2, title: '肖申克的救赎', year: 1994 },
  ]
}
