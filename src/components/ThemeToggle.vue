<script setup lang="ts">
import { MoonIcon, SunIcon } from "@heroicons/vue/24/outline";
import { onMounted, ref } from "vue";
import { useDarkMode } from "@/composables/useDarkMode";
import { t } from "@/i18n";

const { isDark, toggleDark } = useDarkMode();

// The theme is only known in the browser, so the icon waits for it to avoid a mismatch.
const ready = ref(false);
onMounted(() => (ready.value = true));
</script>

<template>
  <button
    type="button"
    class="grid size-9 cursor-pointer sm:size-11 place-items-center"
    :aria-label="ready && isDark ? t.a11y.toLight : t.a11y.toDark"
    @click="toggleDark"
  >
    <template v-if="ready">
      <SunIcon v-if="isDark" class="size-5" aria-hidden="true" />
      <MoonIcon v-else class="size-5" aria-hidden="true" />
    </template>
    <span v-else class="size-5" aria-hidden="true" />
  </button>
</template>
