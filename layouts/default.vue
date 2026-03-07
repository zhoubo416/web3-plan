<template>
  <div class="flex min-h-screen">
    <!-- Left Sidebar -->
    <aside class="w-64 bg-gray-100 dark:bg-gray-800 p-4 border-r border-gray-200 dark:border-gray-700">
      <div class="sticky top-4">
        <h2 class="text-xl font-bold mb-4">Web3 Roadmap</h2>
        <ul class="space-y-2">
          <li>
            <NuxtLink to="/" active-class="text-orange-500 font-semibold" class="block py-2 px-3 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700">
              总览
            </NuxtLink>
          </li>
          <li v-for="item in menuItems" :key="item.href">
            <NuxtLink :to="item.href" active-class="text-orange-500 font-semibold" class="block py-2 px-3 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700">
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </aside>

    <!-- Main Content Area -->
    <main class="flex-1 p-8">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { roadmap } from "~/data/roadmap";
import type { RoadmapPhase } from "~/types/roadmap";

const menuItems = roadmap.phases.map((phase: RoadmapPhase) => ({
  label: phase.title,
  href: `/phase/${phase.id}`,
}));
</script>

<style scoped>
/* Add any specific styles for the layout here */
</style>
