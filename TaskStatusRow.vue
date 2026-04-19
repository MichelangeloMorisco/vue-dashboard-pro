<!-- src/components/TaskStatusRow.vue -->
<template>
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2">
      <div class="w-2.5 h-2.5 rounded-full" :class="color" />
      <span class="text-sm text-gray-600">{{ label }}</span>
    </div>
    <span class="text-sm font-semibold text-gray-900">{{ count }}</span>
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  count: { type: Number, required: true },
  color: { type: String, required: true },
})
</script>
