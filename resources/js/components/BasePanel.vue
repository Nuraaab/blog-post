<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden">
    <div v-if="$slots.header" class="bg-gray-100 px-6 py-4 border-b">
      <slot name="header" />
    </div>

    <div class="p-6">
      <slot />
    </div>

    <div v-if="$slots.footer" class="bg-gray-50 px-6 py-4 border-t">
      <slot name="footer" />
    </div>
  </div>
</template>
