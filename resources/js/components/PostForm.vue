<script setup>
import { reactive, watch } from 'vue';

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ title: '', body: '' }),
  },
  loading: {
    type: Boolean,
    default: false,
  },
  submitLabel: {
    type: String,
    default: 'Submit',
  },
  errors: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(['submit']);

const form = reactive({
  title: '',
  body: '',
});

watch(
  () => props.modelValue,
  (value) => {
    form.title = value?.title ?? '';
    form.body = value?.body ?? '';
  },
  { immediate: true, deep: true }
);

function onSubmit() {
  emit('submit', { title: form.title, body: form.body });
}
</script>

<template>
  <form @submit.prevent="onSubmit" class="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
    <div class="mb-4">
      <label class="block text-gray-700 text-sm font-bold mb-2" for="title">Title</label>
      <input
        id="title"
        v-model="form.title"
        type="text"
        placeholder="Title"
        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
      />
      <p v-if="errors.title?.length" class="text-red-600 text-sm mt-1">{{ errors.title[0] }}</p>
    </div>

    <div class="mb-6">
      <label class="block text-gray-700 text-sm font-bold mb-2" for="body">Content</label>
      <textarea
        id="body"
        v-model="form.body"
        placeholder="Content"
        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-48"
      />
      <p v-if="errors.body?.length" class="text-red-600 text-sm mt-1">{{ errors.body[0] }}</p>
    </div>

    <div class="flex items-center justify-between">
      <button
        type="submit"
        :disabled="loading"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
      >
        {{ loading ? 'Saving...' : submitLabel }}
      </button>
    </div>
  </form>
</template>
