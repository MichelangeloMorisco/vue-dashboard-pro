// src/stores/dashboardStore.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useDashboardStore = defineStore('dashboard', () => {
  // ── State ──────────────────────────────────────────────────────────────────
  const tasks = ref([
    { id: 1, title: 'Aggiornare documentazione API', status: 'todo',       priority: 'high',   category: 'Dev' },
    { id: 2, title: 'Revisione UI componenti',       status: 'inProgress', priority: 'medium', category: 'Design' },
    { id: 3, title: 'Deploy su staging',             status: 'todo',       priority: 'high',   category: 'Dev' },
    { id: 4, title: 'Meeting con il cliente',        status: 'done',       priority: 'low',    category: 'Business' },
    { id: 5, title: 'Ottimizzare query database',    status: 'inProgress', priority: 'medium', category: 'Dev' },
    { id: 6, title: 'Testing modulo pagamenti',      status: 'done',       priority: 'high',   category: 'QA' },
  ])

  const stats = ref([
    { label: 'Utenti Attivi',   value: '2.847', trend: '+12%', positive: true  },
    { label: 'Entrate Mensili', value: '€18.4k', trend: '+8%',  positive: true  },
    { label: 'Task Completati', value: '94',     trend: '+5%',  positive: true  },
    { label: 'Ticket Aperti',   value: '7',      trend: '-3%',  positive: false },
  ])

  const recentActivity = ref([
    { id: 1, user: 'Marco R.',   action: 'ha completato',  target: 'Testing modulo pagamenti', time: '5 min fa',  avatar: 'MR' },
    { id: 2, user: 'Sara L.',    action: 'ha creato',      target: 'Revisione UI componenti',  time: '23 min fa', avatar: 'SL' },
    { id: 3, user: 'Luca M.',    action: 'ha aggiornato',  target: 'Deploy su staging',        time: '1 ora fa',  avatar: 'LM' },
    { id: 4, user: 'Anna P.',    action: 'ha commentato',  target: 'Documentazione API',       time: '2 ore fa',  avatar: 'AP' },
  ])

  // ── Getters ────────────────────────────────────────────────────────────────
  const todoTasks       = computed(() => tasks.value.filter(t => t.status === 'todo'))
  const inProgressTasks = computed(() => tasks.value.filter(t => t.status === 'inProgress'))
  const doneTasks       = computed(() => tasks.value.filter(t => t.status === 'done'))
  const completionRate  = computed(() =>
    tasks.value.length ? Math.round((doneTasks.value.length / tasks.value.length) * 100) : 0
  )

  // ── Actions ────────────────────────────────────────────────────────────────
  function addTask(task) {
    tasks.value.unshift({ id: Date.now(), ...task, status: 'todo' })
  }

  function updateTaskStatus(id, status) {
    const task = tasks.value.find(t => t.id === id)
    if (task) task.status = status
  }

  function deleteTask(id) {
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  return {
    tasks, stats, recentActivity,
    todoTasks, inProgressTasks, doneTasks, completionRate,
    addTask, updateTaskStatus, deleteTask,
  }
})
