// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import TasksView from '../views/TasksView.vue'
import AnalyticsView from '../views/AnalyticsView.vue'

const routes = [
  { path: '/',          name: 'dashboard',  component: DashboardView },
  { path: '/tasks',     name: 'tasks',      component: TasksView },
  { path: '/analytics', name: 'analytics',  component: AnalyticsView },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
