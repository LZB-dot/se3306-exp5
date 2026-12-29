<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchMovies, type Movie } from './movie'
import MovieList from './MovieList.vue'

// 父组件负责取数，把 movies 传给列表，并接收 toggle 事件更新已看状态
const movies = ref<Movie[]>([])
const loading = ref(true)

onMounted(async () => {
  movies.value = await fetchMovies()
  loading.value = false
})

function toggle(id: number) {
  const target = movies.value.find((m) => m.id === id)
  if (target) target.watched = !target.watched
}
</script>

<template>
  <main>
    <h1>Lab 4 观影清单</h1>
    <p v-if="loading">加载中……</p>
    <MovieList v-else :movies="movies" @toggle="toggle" />
  </main>
</template>
