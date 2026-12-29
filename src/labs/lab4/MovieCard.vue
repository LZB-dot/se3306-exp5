<script setup lang="ts">
import type { Movie } from './movie'

// props 与事件都带明确类型，父组件传错字段或事件载荷类型不对都会报错
defineProps<{ movie: Movie }>()
const emit = defineEmits<{ (e: 'toggle', id: number): void }>()
</script>

<template>
  <article class="movie-card">
    <h3>{{ movie.title }}（{{ movie.year }}）· 评分 {{ movie.rating }}</h3>
    <span>{{ movie.watched ? '已看' : '未看' }}</span>
    <button type="button" @click="emit('toggle', movie.id)">切换已看</button>
  </article>
</template>
