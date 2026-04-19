<!-- src/views/TasksView.vue -->
<template>
  <div class="p-8">
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Task</h1>
        <p class="text-gray-500 mt-1">Gestisci tutte le attività del progetto.</p>
      </div>
      <button class="btn-primary flex items-center gap-2" @click="showForm = true">
        <PlusIcon class="w-4 h-4" />
        Nuova attività
      </button>
    </div>

    <!-- Add task form -->
    <div v-if="showForm" class="card mb-6">
      <h2 class="text-base font-semibold text-gray-900 mb-4">Aggiungi attività</h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <input
          v-model="newTask.title"
          placeholder="Titolo attività *"
          class="col-span-2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <select
          v-model="newTask.priority"
          class="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="low">Priorità Bassa</option>
          <option value="medium">Priorità Media</option>
          <option value="high">Priorità Alta</option>
        </select>
        <input
          v-model="newTask.category"
          placeholder="Categoria (es: Dev, Design...)"
          class="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <div class="flex gap-2 sm:col-span-2 justify-end">
          <button class="btn-ghost text-sm" @click="showForm = false">Annulla</button>
          <button class="btn-primary text-sm" @click="handleAddTask">Salva</button>
        </div>
      </div>
    </div>

    <!-- Kanban columns -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <KanbanColumn
        title="Da fare"
        status="todo"
        color="bg-blue-500"
        :tasks="store.todoTasks"
      />
      <KanbanColumn
        title="In corso"
        status="inProgress"
        color="bg-yellow-500"
        :tasks="store.inProgressTasks"
      />
      <KanbanColumn
        title="Completati"
        status="done"
        color="bg-green-500"
        :tasks="store.doneTasks"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { PlusIcon } from '@heroicons/vue/24/outline'
import { useDashboardStore } from '../stores/dashboardStore'
import KanbanColumn from '../components/KanbanColumn.vue'

const store = useDashboardStore()
const showForm = ref(false)
const newTask = reactive({ title: '', priority: 'medium', category: 'Dev' })

function handleAddTask() {
  if (!newTask.title.trim()) return
  store.addTask({ ...newTask })
  newTask.title = ''
  newTask.priority = 'medium'
  newTask.category = 'Dev'
  showForm.value = false
}
</script>
