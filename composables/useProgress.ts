import { onMounted, watch } from "vue";

const PROGRESS_KEY = "web3-roadmap-progress-v1";
const NOTES_KEY = "web3-roadmap-notes-v1";

export const useProgress = () => {
  const progress = useState<Record<string, boolean>>("roadmap-progress", () => ({}));
  const notes = useState<Record<string, string>>("roadmap-notes", () => ({}));

  const loadFromStorage = () => {
    if (!process.client) return;

    try {
      const stored = localStorage.getItem(PROGRESS_KEY);
      if (stored) {
        progress.value = JSON.parse(stored) as Record<string, boolean>;
      }
    } catch {
      progress.value = {};
    }

    try {
      const storedNotes = localStorage.getItem(NOTES_KEY);
      if (storedNotes) {
        notes.value = JSON.parse(storedNotes) as Record<string, string>;
      }
    } catch {
      notes.value = {};
    }
  };

  const persistProgress = () => {
    if (!process.client) return;
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress.value));
  };

  const persistNotes = () => {
    if (!process.client) return;
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes.value));
  };

  const resetAll = () => {
    progress.value = {};
    notes.value = {};
    persistProgress();
    persistNotes();
  };

  onMounted(() => {
    loadFromStorage();
  });

  watch(progress, () => persistProgress(), { deep: true });
  watch(notes, () => persistNotes(), { deep: true });

  return {
    progress,
    notes,
    resetAll
  };
};
