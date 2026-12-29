<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchMovies } from '../api/movies'
import type { Movie } from '../types/movie'

// 列表组件直接请求接口，分别维护成功态的列表和失败态的错误提示
const movies = ref<Movie[]>([])
const error = ref('')

onMounted(async () => {
  try {
    movies.value = await fetchMovies()
  } catch {
    error.value = '加载失败，请稍后再试'
  }
})
</script>

<template>
  <section>
    <p v-if="error" data-test="error">{{ error }}</p>
    <ul v-else>
      <li v-for="movie in movies" :key="movie.id" data-test="item">
        {{ movie.title }}（{{ movie.year }}）
      </li>
    </ul>
  </section>
</template>
