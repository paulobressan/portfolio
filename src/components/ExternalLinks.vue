<script setup lang="ts">
import { ArrowUpRightIcon } from "@heroicons/vue/16/solid";
import { t } from "@/i18n";
import type { CareerEntry } from "@/types";

defineProps<{ entry: CareerEntry }>();
</script>

<template>
  <p v-if="entry.url || entry.links" class="flex flex-wrap gap-x-5 text-[0.9375rem] font-medium">
    <a
      v-if="entry.url"
      :href="entry.url"
      class="inline-flex items-center gap-0.5 py-1.5 text-accent hover:underline hover:underline-offset-4"
      target="_blank"
      rel="noopener"
      :aria-label="`${t.entry.visit}: ${entry.company}`"
    >
      {{ t.entry.visit }}<ArrowUpRightIcon class="size-4" aria-hidden="true" />
    </a>
    <a
      v-for="link in entry.links"
      :key="link.url"
      :href="link.url"
      class="inline-flex items-center gap-0.5 py-1.5 text-accent hover:underline hover:underline-offset-4"
      target="_blank"
      rel="noopener"
    >
      {{ link.label }}<ArrowUpRightIcon class="size-4" aria-hidden="true" />
    </a>
  </p>
</template>
