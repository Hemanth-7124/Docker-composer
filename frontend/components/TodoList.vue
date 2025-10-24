<template>
  <div class="bg-gray-50 p-6 rounded-lg">
    <h2 class="text-2xl font-bold mb-4">My Todos</h2>
    <div v-if="loading" class="text-center text-gray-500 py-8">
      Loading todos...
    </div>
    <div v-else-if="todos.length === 0" class="text-center text-gray-500 py-8">
      No todos yet. Add one above!
    </div>
    <div v-else>
      <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggle="$emit('toggle', $event)"
        @delete="$emit('delete', $event)"
      />
    </div>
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
  todos: Todo[];
  loading?: boolean;
}>();

defineEmits(['toggle', 'delete']);
</script>
