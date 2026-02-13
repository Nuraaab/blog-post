<script setup>
defineProps({
  post: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['view', 'edit', 'delete']);
</script>

<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
    <div class="p-6 flex-grow">
      <h3 class="text-xl font-semibold mb-2 text-gray-800">{{ post.title }}</h3>
      <p class="text-gray-600 line-clamp-3">{{ post.body }}</p>
    </div>

    <div class="bg-gray-50 px-6 py-4 border-t flex justify-end space-x-2">
      <button @click="emit('view', post)" class="text-blue-600 hover:text-blue-900 font-medium">View</button>
      <button @click="emit('edit', post)" class="text-yellow-600 hover:text-yellow-900 font-medium">Edit</button>
      <button @click="emit('delete', post)" class="text-red-600 hover:text-red-900 font-medium">Delete</button>
    </div>
  </div>
</template>
