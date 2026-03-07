import { ref } from "vue";
import { useAsyncData } from "nuxt/app";
import type { ResourceItem } from "~/types/content";
import debounce from "lodash.debounce"; // Import debounce

export const useResources = async () => {
  const userResources = ref<Record<string, ResourceItem[]>>({});

  const { data } = await useAsyncData("resources-initial", () =>
    $fetch<ResourceItem[]>("/api/resources"), { server: true }
  );
  if (data.value) {
    const newResources: Record<string, ResourceItem[]> = {};
    data.value.forEach((item: ResourceItem) => {
      if (!newResources[item.sectionId]) {
        newResources[item.sectionId] = [];
      }
      newResources[item.sectionId].push(item);
    });
    userResources.value = newResources;
  }

  const addResourceToDb = async (sectionId: string, item: Omit<ResourceItem, "id" | "sectionId">) => {
    const newItem: Omit<ResourceItem, "id"> = {
      ...item,
      sectionId,
    };

    const created = await $fetch<ResourceItem>("/api/resources", {
      method: "POST",
      body: newItem
    });

    const current = userResources.value[sectionId] ?? [];
    userResources.value = {
      ...userResources.value,
      [sectionId]: [...current, created],
    };
  };

  const removeResourceFromDb = async (sectionId: string, itemId: string) => {
    await $fetch(`/api/resources/${itemId}`, {
      method: "DELETE",
    });

    const current = userResources.value[sectionId] ?? [];
    userResources.value = {
      ...userResources.value,
      [sectionId]: current.filter((item: ResourceItem) => item.id !== itemId),
    };
  };

  // Debounced versions of the functions
  const debouncedAddResource = debounce(addResourceToDb, 500);
  const debouncedRemoveResource = debounce(removeResourceFromDb, 500);

  return {
    userResources,
    addResource: debouncedAddResource,
    removeResource: debouncedRemoveResource
  };
};
