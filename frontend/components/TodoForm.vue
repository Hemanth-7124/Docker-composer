<template>
  <div class="bg-white p-6 rounded-lg shadow-md mb-6">
    <h2 class="text-2xl font-bold mb-4">Add New Todo</h2>
    <form @submit.prevent="handleSubmit">
      <div class="mb-4">
        <label for="title" class="block text-gray-700 font-medium mb-2">Title</label>
        <input
          v-model="title"
          type="text"
          id="title"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter todo title"
        />
      </div>
      <div class="mb-4">
        <label for="description" class="block text-gray-700 font-medium mb-2">Description</label>
        <textarea
          v-model="description"
          id="description"
          rows="3"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter todo description"
        ></textarea>
      </div>
      <button
        type="submit"
        :disabled="loading"
        class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
      >
        {{ loading ? 'Adding...' : 'Add Todo' }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['todo-added']);

const title = ref('');
const description = ref('');
const loading = ref(false);

const handleSubmit = async () => {
  if (title.value.trim()) {
    loading.value = true;
    emit('todo-added', {
      title: title.value,
      description: description.value,
      completed: false
    });
    title.value = '';
    description.value = '';
    loading.value = false;
  }
};
</script>
