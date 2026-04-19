<!-- src/components/KanbanColumn.vue -->
<template>
  <div class="bg-gray-100 rounded-2xl p-4">
    <div class="flex items-center gap-2 mb-4">
      <div class="w-2.5 h-2.5 rounded-full" :class="color" />
      <h3 class="font-semibold text-gray-700 text-sm">{{ title }}</h3>
      <span class="ml-auto bg-white text-gray-500 text-xs font-semibold px-2 py-0.5 rounded-full">
        {{ tasks.length }}
      </span>
    </div>

    <div class="space-y-3 min-h-[120px]">
      <div
        v-for="task in tasks"
        :key="task.id"
        class="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
      >
        <div class="flex items-start justify-between gap-2">
          <p class="text-sm font-medium text-gray-800 leading-snug">{{ task.title }}</p>
          <button
            class="text-gray-300 hover:text-red-400 transition-colors shrink-0"
            @click="store.deleteTask(task.id)"
          >
            <XMarkIcon class="w-4 h-4" />
          </button>
        </div>

        <div class="flex items-center justify-between mt-3">
          <span
            class="text-xs font-medium px-2 py-0.5 rounded-full"
            :class="priorityClass(task.priority)"
          >
            {{ priorityLabel(task.priority) }}
          </span>
          <span class="text-xs text-gray-400">{{ task.category }}</span>
        </div>

        <!-- Status change buttons -->
        <div class="flex gap-1 mt-3 flex-wrap">
          <button
            v-for="s in otherStatuses(task.status)"
            :key="s.value"
            class="text-xs text-gray-500 hover:text-primary-600 hover:bg-primary-50 px-2 py-1 rounded-lg transition-colors"
            @click="store.updateTaskStatus(task.id, s.value)"
          >
            → {{ s.label }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { XMarkIcon } from '@heroicons/vue/24/outline'
import { useDashboardStore } from '../stores/dashboardStore'

defineProps({
  title:  { type: String,  required: true },
  status: { type: String,  required: true },
  color:  { type: String,  required: true },
  tasks:  { type: Array,   default: () => [] },
})

const store = useDashboardStore()

const allStatuses = [
  { value: 'todo',       label: 'Da fare'   },
  { value: 'inProgress', label: 'In corso'  },
  { value: 'done',       label: 'Completato' },
]

function otherStatuses(current) {
  return allStatuses.filter(s => s.value !== current)
}

function priorityClass(p) {
  return {
    high:   'bg-red-100 text-red-600',
    medium: 'bg-yellow-100 text-yellow-600',
    low:    'bg-green-100 text-green-600',
  }[p]
}

function priorityLabel(p) {
  return { high: 'Alta', medium: 'Media', low: 'Bassa' }[p]
}
</script>
