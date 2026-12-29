// Lab 4 共用的 Movie 类型与假数据接口

export interface Movie {
  id: number
  title: string
  year: number
  rating: number
  watched: boolean
}

const seed: Movie[] = [
  { id: 1, title: '肖申克的救赎', year: 1994, rating: 9.7, watched: true },
  { id: 2, title: '霸王别姬', year: 1993, rating: 9.6, watched: true },
  { id: 3, title: '让子弹飞', year: 2010, rating: 9.0, watched: false },
  { id: 4, title: '无间道', year: 2002, rating: 9.3, watched: false },
  { id: 5, title: '大话西游', year: 1995, rating: 9.2, watched: false },
  { id: 6, title: '活着', year: 1994, rating: 9.3, watched: true },
  { id: 7, title: '疯狂动物城', year: 2016, rating: 9.2, watched: false },
]

// 模拟接口延迟 300ms 返回影片列表
export function fetchMovies(): Promise<Movie[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...seed]), 300)
  })
}
