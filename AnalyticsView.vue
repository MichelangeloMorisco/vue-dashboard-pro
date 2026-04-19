<!-- src/views/AnalyticsView.vue -->
<template>
  <div class="p-8">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Analytics</h1>
      <p class="text-gray-500 mt-1">Panoramica delle performance del progetto.</p>
    </div>

    <!-- Summary cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
      <div class="card text-center">
        <p class="text-4xl font-bold text-primary-600">{{ store.completionRate }}%</p>
        <p class="text-sm text-gray-500 mt-2">Tasso di completamento</p>
      </div>
      <div class="card text-center">
        <p class="text-4xl font-bold text-yellow-500">{{ store.inProgressTasks.length }}</p>
        <p class="text-sm text-gray-500 mt-2">Task in corso</p>
      </div>
      <div class="card text-center">
        <p class="text-4xl font-bold text-green-500">{{ store.doneTasks.length }}</p>
        <p class="text-sm text-gray-500 mt-2">Task completati</p>
      </div>
    </div>

    <!-- Priority breakdown -->
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <div class="card">
        <h2 class="text-base font-semibold text-gray-900 mb-5">Task per Priorità</h2>
        <div class="space-y-4">
          <div v-for="item in priorityBreakdown" :key="item.label">
            <div class="flex justify-between text-sm mb-1">
              <span class="text-gray-600 font-medium">{{ item.label }}</span>
              <span class="text-gray-900 font-semibold">{{ item.count }}</span>
            </div>
            <div class="w-full bg-gray-100 rounded-full h-2.5">
              <div
                class="h-2.5 rounded-full transition-all duration-500"
                :class="item.color"
                :style="{ width: (item.count / store.tasks.length * 100) + '%' }"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2 class="text-base font-semibold text-gray-900 mb-5">Task per Categoria</h2>
        <div class="space-y-3">
          <div
            v-for="item in categoryBreakdown"
            :key="item.category"
            class="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
          >
            <div class="flex items-center gap-3">
              <div class="w-2 h-2 rounded-full bg-primary-500" />
              <span class="text-sm text-gray-700">{{ item.category }}</span>
            </div>
            <span class="text-sm font-semibold text-gray-900 bg-gray-100 px-2.5 py-0.5 rounded-full">
              {{ item.count }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useDashboardStore } from '../stores/dashboardStore'

const store = useDashboardStore()

const priorityBreakdown = computed(() => [
  { label: 'Alta',   count: store.tasks.filter(t => t.priority === 'high').length,   color: 'bg-red-500'    },
  { label: 'Media',  count: store.tasks.filter(t => t.priority === 'medium').length, color: 'bg-yellow-500' },
  { label: 'Bassa',  count: store.tasks.filter(t => t.priority === 'low').length,    color: 'bg-green-500'  },
])

const categoryBreakdown = computed(() => {
  const map = {}
  store.tasks.forEach(t => { map[t.category] = (map[t.category] || 0) + 1 })
  return Object.entries(map).map(([category, count]) => ({ category, count }))
})
</script>
