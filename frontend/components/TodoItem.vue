<template>
  <div class="bg-white p-4 rounded-lg shadow-md mb-3 flex items-center justify-between">
    <div class="flex items-center flex-1">
      <input
        type="checkbox"
        :checked="todo.completed"
        @change="$emit('toggle', todo.id)"
        class="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 mr-4"
      />
      <div class="flex-1">
        <h3
          :class="['text-lg font-semibold', todo.completed && 'line-through text-gray-500']"
        >
          {{ todo.title }}
        </h3>
        <p
          v-if="todo.description"
          :class="['text-gray-600 text-sm', todo.completed && 'line-through']"
        >
          {{ todo.description }}
        </p>
        <p class="text-xs text-gray-400 mt-1">
          {{ formatDate(todo.created_at) }}
        </p>
      </div>
    </div>
    <button
      @click="$emit('delete', todo.id)"
      class="ml-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
    >
      Delete
    </button>
  </div>
</template>

<script setup lang="ts">
interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at: string;
}

defineProps<{
  todo: Todo;
}>();

defineEmits(['toggle', 'delete']);

const formatDate = (dateString: string) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
};
</script>
