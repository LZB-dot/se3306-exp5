<script setup lang="ts">
import type { Movie } from '../lab2'

// 用泛型写法声明 props，size 限定三种尺寸并由 withDefaults 提供默认值
const props = withDefaults(
  defineProps<{
    movie: Movie
    size?: 'sm' | 'md' | 'lg'
  }>(),
  { size: 'md' },
)

// 元组写法声明 toggle 事件，载荷为影片 id
const emit = defineEmits<{
  (e: 'toggle', id: number): void
}>()
</script>

<template>
  <div class="card" :class="props.size">
    <h3>{{ props.movie.title }}（{{ props.movie.year }}）</h3>
    <button type="button" @click="emit('toggle', props.movie.id)">切换已看</button>
  </div>
</template>
