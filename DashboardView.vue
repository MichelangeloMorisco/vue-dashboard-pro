<!-- src/views/DashboardView.vue -->
<template>
  <div class="p-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
      <p class="text-gray-500 mt-1">Benvenuto! Ecco il riepilogo di oggi.</p>
    </div>

    <!-- KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
      <div
        v-for="stat in store.stats"
        :key="stat.label"
        class="card"
      >
        <p class="text-sm text-gray-500 font-medium">{{ stat.label }}</p>
        <p class="text-3xl font-bold text-gray-900 mt-2">{{ stat.value }}</p>
        <p
          class="text-sm font-medium mt-2"
          :class="stat.positive ? 'text-green-600' : 'text-red-500'"
        >
          {{ stat.trend }} rispetto al mese scorso
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <!-- Task summary -->
      <div class="card xl:col-span-1">
        <h2 class="text-base font-semibold text-gray-900 mb-5">Stato Task</h2>
        <div class="space-y-4">
          <TaskStatusRow label="Da fare"   :count="store.todoTasks.length"       color="bg-blue-500"   />
          <TaskStatusRow label="In corso"  :count="store.inProgressTasks.length" color="bg-yellow-500" />
          <TaskStatusRow label="Completati" :count="store.doneTasks.length"       color="bg-green-500"  />
        </div>
        <div class="mt-6">
          <div class="flex justify-between text-sm mb-1">
            <span class="text-gray-500">Completamento</span>
            <span class="font-semibold text-gray-900">{{ store.completionRate }}%</span>
          </div>
          <div class="w-full bg-gray-100 rounded-full h-2">
            <div
              class="bg-primary-600 h-2 rounded-full transition-all duration-500"
              :style="{ width: store.completionRate + '%' }"
            />
          </div>
        </div>
      </div>

      <!-- Recent activity -->
      <div class="card xl:col-span-2">
        <h2 class="text-base font-semibold text-gray-900 mb-5">Attività Recenti</h2>
        <ul class="space-y-4">
          <li
            v-for="item in store.recentActivity"
            :key="item.id"
            class="flex items-start gap-4"
          >
            <div class="w-9 h-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold shrink-0">
              {{ item.avatar }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-gray-700">
                <span class="font-semibold">{{ item.user }}</span>
                {{ item.action }}
                <span class="font-medium text-gray-900">{{ item.target }}</span>
              </p>
              <p class="text-xs text-gray-400 mt-0.5">{{ item.time }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useDashboardStore } from '../stores/dashboardStore'
import TaskStatusRow from '../components/TaskStatusRow.vue'

const store = useDashboardStore()
</script>
