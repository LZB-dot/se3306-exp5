<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Movie } from './movie'
import MovieCard from './MovieCard.vue'

const props = defineProps<{ movies: Movie[] }>()
const emit = defineEmits<{ (e: 'toggle', id: number): void }>()

// 内部维护已显示条数，分页步进为 3
const visibleCount = ref(3)
const visibleMovies = computed(() => props.movies.slice(0, visibleCount.value))

// 加载更多时把上限夹在总数以内，避免越界
function loadMore() {
  visibleCount.value = Math.min(visibleCount.value + 3, props.movies.length)
}
</script>

<template>
  <section>
    <MovieCard
      v-for="movie in visibleMovies"
      :key="movie.id"
      :movie="movie"
      @toggle="emit('toggle', $event)"
    />
    <button
      v-if="visibleCount < props.movies.length"
      type="button"
      @click="loadMore"
    >
      加载更多
    </button>
  </section>
</template>
