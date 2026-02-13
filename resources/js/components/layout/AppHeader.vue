<template>
  <header class="bg-white shadow-sm border-b">
    <div class="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between">
        <RouterLink to="/" class="text-xl font-bold text-gray-800">Laravel Blog</RouterLink>

        <RouterLink
          to="/posts/create"
          class="rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + New Post
        </RouterLink>
      </div>
    </div>
  </header>
</template>
