<script setup lang="ts">
import type { Movie } from '../types/movie'

// 用 data-test 锚点供测试定位，避免依赖会调整的样式类名
defineProps<{ movie: Movie }>()
const emit = defineEmits<{ (e: 'remove', id: number): void }>()
</script>

<template>
  <article class="movie-card">
    <h3 data-test="title">{{ movie.title }}</h3>
    <span data-test="year">{{ movie.year }} 年</span>
    <button type="button" data-test="remove" @click="emit('remove', movie.id)">
      删除
    </button>
  </article>
</template>
