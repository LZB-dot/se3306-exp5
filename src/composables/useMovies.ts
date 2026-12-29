import { ref } from 'vue'

export interface Movie {
  id: number
  title: string
  year: number
}

const KEY = 'movies'

// 组合式函数：统一管理影片列表及本地持久化
export function useMovies() {
  const list = ref<Movie[]>([])

  function save() {
    localStorage.setItem(KEY, JSON.stringify(list.value))
  }

  function add(input: Omit<Movie, 'id'>): Movie {
    const movie: Movie = { id: Date.now(), ...input }
    list.value.push(movie)
    save()
    return movie
  }

  function remove(id: number): boolean {
    const before = list.value.length
    list.value = list.value.filter((m) => m.id !== id)
    save()
    return list.value.length < before
  }

  return { list, add, remove }
}
