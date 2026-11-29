<script setup lang="ts">
import { ChevronRightIcon } from "@heroicons/vue/20/solid";
import { t } from "@/i18n";
import type { CareerEntry } from "@/types";

defineProps<{ entry: CareerEntry }>();
</script>

<template>
  <details class="disclosure">
    <summary>
      <ChevronRightIcon class="size-4" aria-hidden="true" />
      {{ t.entry.more }}
    </summary>
    <ul class="mt-2 space-y-1.5 pl-5 text-[0.9375rem] text-muted">
      <li v-for="item in t.entries[entry.id].more" :key="item" class="list-disc marker:text-line">
        {{ item }}
      </li>
    </ul>
    <ul
      v-if="entry.technologies.length"
      class="mt-3 flex flex-wrap gap-1.5"
      :aria-label="t.entry.builtWith"
    >
      <li
        v-for="tech in entry.technologies"
        :key="tech"
        class="rounded-md border border-line px-2 py-0.5 text-xs font-medium text-muted"
      >
        {{ tech }}
      </li>
    </ul>
  </details>
</template>
