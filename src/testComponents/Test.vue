<script setup lang="ts">
const modules = import.meta.glob('./*.vue');

// 排除目前的 Index.vue 檔案
const componentPaths = Object.keys(modules)
  .filter((path) => !path.endsWith('Index.vue'))
  .map((path) => {
    const name = path.split('/').pop()!;
    return {
      name,
      path: `${name.toLowerCase()}`,
    };
  });

</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Test Components</h1>
    <ul class="space-y-2">
      <li v-for="comp in componentPaths" :key="comp.name">
        <router-link :to="`/test/${comp.path}`" class="text-blue-600 hover:underline text-lg">
          {{ comp.name }}
        </router-link>
      </li>
    </ul>
  </div>

  <router-view />
</template>
