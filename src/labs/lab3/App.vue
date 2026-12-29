<script setup lang="ts">
import { ref } from 'vue'
import type { Movie } from '../lab2'
import MovieCard from './MovieCard.vue'

// 父组件持有一部影片，传给类型化子组件
const movie = ref<Movie>({
  id: 1,
  title: '让子弹飞',
  year: 2010,
  rating: 9,
  watched: false,
})

// 故意把 year 写成字符串，验证类型约束会拦住（@ts-expect-error 断言此处必报错）
// @ts-expect-error year 必须是 number
const badMovie: Movie = { id: 2, title: '霸王别姬', year: '1993', rating: 9, watched: false }
void badMovie

function onToggle(id: number) {
  if (movie.value.id === id) movie.value.watched = !movie.value.watched
}
</script>

<template>
  <MovieCard :movie="movie" @toggle="onToggle" />
</template>
