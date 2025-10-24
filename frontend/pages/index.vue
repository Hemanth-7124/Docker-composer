<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
    <div class="container mx-auto px-4 max-w-4xl">
      <h1 class="text-4xl font-bold text-center mb-8 text-gray-800">
        Todo List Application
      </h1>

      <TodoForm @todo-added="handleAddTodo" />

      <TodoList
        :todos="todos"
        :loading="loading"
        @toggle="handleToggleTodo"
        @delete="handleDeleteTodo"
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

const config = useRuntimeConfig();
const apiBase = config.public.apiBase;

const todos = ref<Todo[]>([]);
const loading = ref(false);

// Fetch todos on mount
const fetchTodos = async () => {
  loading.value = true;
  try {
    const response = await $fetch<{ success: boolean; data: Todo[] }>(`${apiBase}/todos`);
    if (response.success) {
      todos.value = response.data;
    }
  } catch (error) {
    console.error('Error fetching todos:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchTodos();
});

const handleAddTodo = async (newTodo: { title: string; description: string; completed: boolean }) => {
  try {
    const response = await $fetch<{ success: boolean; data: Todo }>(`${apiBase}/todos`, {
      method: 'POST',
      body: newTodo
    });

    if (response.success) {
      todos.value.unshift(response.data);
    }
  } catch (error) {
    console.error('Error creating todo:', error);
  }
};

const handleToggleTodo = async (id: number) => {
  const todo = todos.value.find(t => t.id === id);
  if (todo) {
    try {
      const response = await $fetch<{ success: boolean; data: Todo }>(`${apiBase}/todos/${id}`, {
        method: 'PUT',
        body: { completed: !todo.completed }
      });

      if (response.success) {
        todo.completed = response.data.completed;
      }
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  }
};

const handleDeleteTodo = async (id: number) => {
  try {
    const response = await $fetch<{ success: boolean }>(`${apiBase}/todos/${id}`, {
      method: 'DELETE'
    });

    if (response.success) {
      todos.value = todos.value.filter(t => t.id !== id);
    }
  } catch (error) {
    console.error('Error deleting todo:', error);
  }
};
</script>
