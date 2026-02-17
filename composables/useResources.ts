import { onMounted, watch } from "vue";
import type { ResourceItem } from "~/types/content";

const RESOURCES_KEY = "web3-roadmap-resources-v1";

export const useResources = () => {
  const userResources = useState<Record<string, ResourceItem[]>>(
    "roadmap-user-resources",
    () => ({})
  );

  const loadFromStorage = () => {
    if (!process.client) return;

    try {
      const stored = localStorage.getItem(RESOURCES_KEY);
      if (stored) {
        userResources.value = JSON.parse(stored) as Record<string, ResourceItem[]>;
      }
    } catch {
      userResources.value = {};
    }
  };

  const persistResources = () => {
    if (!process.client) return;
    localStorage.setItem(RESOURCES_KEY, JSON.stringify(userResources.value));
  };

  const addResource = (sectionId: string, item: Omit<ResourceItem, "id">) => {
    const newItem: ResourceItem = {
      ...item,
      id: `${sectionId}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
    };

    const current = userResources.value[sectionId] ?? [];
    userResources.value = {
      ...userResources.value,
      [sectionId]: [...current, newItem]
    };
  };

  const removeResource = (sectionId: string, itemId: string) => {
    const current = userResources.value[sectionId] ?? [];
    userResources.value = {
      ...userResources.value,
      [sectionId]: current.filter((item) => item.id !== itemId)
    };
  };

  onMounted(() => {
    loadFromStorage();
  });

  watch(userResources, () => persistResources(), { deep: true });

  return {
    userResources,
    addResource,
    removeResource
  };
};
