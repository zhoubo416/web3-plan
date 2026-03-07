import { watch, ref } from "vue";
import { useAsyncData } from "nuxt/app";
import type { ProgressItem } from "~/types/content";
import debounce from "lodash.debounce"; // Import debounce

export const useProgress = async () => {
  const progress = ref<Record<string, boolean>>({});
  const notes = ref<Record<string, string>>({});
  const ready = ref(false);

  const { data } = await useAsyncData("progress-initial", () =>
    $fetch<ProgressItem[]>("/api/progress"), { server: true }
  );
  if (data.value) {
    const newProgress: Record<string, boolean> = {};
    const newNotes: Record<string, string> = {};
    data.value.forEach((item: ProgressItem) => {
      if (item.type === "progress") {
        newProgress[item.itemId] = item.value === "true";
      } else if (item.type === "note") {
        newNotes[item.itemId] = item.value;
      }
    });
    progress.value = newProgress;
    notes.value = newNotes;
  }
  ready.value = typeof window !== "undefined";

  const saveProgressToDb = async (itemId: string, value: boolean) => {
    await $fetch("/api/progress", {
      method: "POST",
      body: { itemId, type: "progress", value: String(value) }
    });
  };

  const saveNoteToDb = async (itemId: string, value: string) => {
    await $fetch("/api/progress", {
      method: "POST",
      body: { itemId, type: "note", value }
    });
  };

  // Debounced versions of the save functions
  const debouncedSaveProgress = debounce(saveProgressToDb, 500);
  const debouncedSaveNote = debounce(saveNoteToDb, 500);

  const resetAll = async () => {
    progress.value = {};
    notes.value = {};
  };

  watch(
    progress,
    (newProgress) => {
      if (!ready.value) return;
      for (const itemId in newProgress) {
        debouncedSaveProgress(itemId, newProgress[itemId]);
      }
    },
    { deep: true }
  );

  watch(
    notes,
    (newNotes) => {
      if (!ready.value) return;
      for (const itemId in newNotes) {
        debouncedSaveNote(itemId, newNotes[itemId]);
      }
    },
    { deep: true }
  );

  return {
    progress,
    notes,
    resetAll
  };
};
