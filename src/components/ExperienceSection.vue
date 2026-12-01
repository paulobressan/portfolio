<script setup lang="ts">
import { career } from "@/data/career";
import { formatPeriod } from "@/dates";
import { t } from "@/i18n";
import EntryDetails from "./EntryDetails.vue";
import ExternalLinks from "./ExternalLinks.vue";

const jobs = career.filter((entry) => entry.track === "engineer");
</script>

<template>
  <section id="experience" class="wrap py-12 sm:py-14">
    <h2 class="section-title">{{ t.engineering.title }}</h2>
    <p class="mt-2 text-muted">{{ t.engineering.intro }}</p>

    <ol class="mt-8">
      <li
        v-for="entry in jobs"
        :id="entry.id"
        :key="entry.id"
        tabindex="-1"
        class="job grid gap-x-8 gap-y-1 border-t border-line py-7 sm:grid-cols-[9rem_1fr]"
      >
        <p class="pt-0.5 text-sm text-muted tabular-nums" data-allow-mismatch="text">{{ formatPeriod(entry, t.entry.since) }}</p>
        <div class="max-w-[38rem]">
          <h3 class="font-semibold" translate="no">{{ entry.company }}</h3>
          <p class="text-sm text-muted">{{ t.entries[entry.id].role }}</p>
          <p class="mt-2 text-[0.9375rem] text-muted">{{ t.entries[entry.id].summary }}</p>
          <div class="mt-3 space-y-2">
            <ExternalLinks :entry="entry" />
            <EntryDetails :entry="entry" />
          </div>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.job:focus {
  outline: none;
}

.job:focus h3 {
  color: var(--accent);
}
</style>
