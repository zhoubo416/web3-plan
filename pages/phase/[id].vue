<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import { roadmap } from "~/data/roadmap";
import { useProgress } from "~/composables/useProgress";
import type { RoadmapPhase, RoadmapTask } from "~/types/roadmap";

const route = useRoute();
const phaseId = route.params.id as string;
const { progress, notes } = await useProgress();

const phase = computed<RoadmapPhase | undefined>(() =>
  roadmap.phases.find((p: RoadmapPhase) => p.id === phaseId)
);

const getPhaseStats = (currentPhase: RoadmapPhase) => {
  const total = currentPhase.tasks.length;
  const done = currentPhase.tasks.filter((task: RoadmapTask) => progress.value[task.id]).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return { total, done, percent };
};

const showNotes = ref(true); // Assuming we want to show notes by default or control it later

if (!phase.value) {
  // Handle case where phase is not found, e.g., redirect to 404 or index
  // For now, we'll just show an empty page or a message
}
</script>

<template>
  <div v-if="phase" class="phase-detail">
    <UCard class="mb-6">
      <template #header>
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white">{{ phase.title }}</h3>
            <p class="text-gray-500 dark:text-gray-400 text-sm mt-1">{{ phase.duration }} · {{ phase.goal }}</p>
          </div>
          <div class="flex flex-col items-end gap-2">
            <UBadge color="orange" variant="subtle">
              {{ getPhaseStats(phase).done }}/{{ getPhaseStats(phase).total }}
            </UBadge>
            <UProgress :value="getPhaseStats(phase).percent" color="orange" class="w-48" />
          </div>
        </div>
      </template>

      <div v-if="phase.valueTips?.length" class="mb-6">
        <p class="text-orange-500 text-xs uppercase font-mono mb-2">就业价值</p>
        <ul class="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
          <li v-for="tip in phase.valueTips" :key="tip">{{ tip }}</li>
        </ul>
      </div>

      <div class="space-y-4">
        <UCard v-for="task in phase.tasks" :key="task.id">
          <div class="flex items-start gap-3 mb-3">
            <UCheckbox v-model="progress[task.id]" :label="task.title" />
            <p v-if="task.detail" class="text-sm text-gray-500 dark:text-gray-400">{{ task.detail }}</p>
          </div>
          <div v-if="showNotes" class="mt-4">
            <label class="block text-xs uppercase font-mono text-orange-500 mb-1">补充内容 / 链接</label>
            <UTextarea
              v-model="notes[task.id]"
              :rows="5"
              class="w-full"
              placeholder="写下你找到的课程、博客、文档链接，或自己的学习笔记。"
            />
          </div>
        </UCard>
      </div>
    </UCard>
  </div>
  <div v-else class="text-center py-10">
    <p class="text-gray-500 dark:text-gray-400">阶段未找到。</p>
  </div>
</template>

<style scoped>
/* Minimal scoped styles, relying on Nuxt UI and global CSS */
.phase-detail {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 0; /* Add some padding to the detail page */
}
</style>
