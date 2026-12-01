<script setup lang="ts">
import { ArrowUpRightIcon } from "@heroicons/vue/16/solid";
import { career } from "@/data/career";
import { formatCount, formatPeriod } from "@/dates";
import { t } from "@/i18n";
import type { CareerEntry } from "@/types";
import EntryDetails from "./EntryDetails.vue";

// Ongoing companies first, then the ones that ended.
const companies = career
  .filter((entry) => entry.track === "founder")
  .sort((a, b) => Number(Boolean(a.end)) - Number(Boolean(b.end)));


/** The link text: the site's domain, or the @handle for an X profile. */
function linkLabel(entry: CareerEntry) {
  if (!entry.url) return "";
  const url = new URL(entry.url);
  const host = url.hostname.replace(/^www\./, "");
  return host === "x.com" ? `@${url.pathname.split("/")[1]}` : host;
}
</script>

<template>
  <section id="companies" class="wrap py-12 sm:py-14">
    <h2 class="section-title">{{ t.companies.title }}</h2>
    <p class="mt-2 text-muted">{{ t.companies.intro }}</p>

    <ul class="mt-8 border-t border-line">
      <li
        v-for="entry in companies"
        :id="entry.id"
        :key="entry.id"
        tabindex="-1"
        class="company grid gap-x-8 gap-y-3 border-b border-line py-7 sm:grid-cols-[15rem_1fr]"
      >
        <div class="flex items-start gap-3.5">
          <img
            :src="entry.logo"
            alt=""
            width="44"
            height="44"
            loading="lazy"
            class="size-11 shrink-0 rounded-xl border border-line bg-white object-cover"
            :class="{ 'border-transparent': entry.logoBg }"
            :style="entry.logoBg ? { background: entry.logoBg } : undefined"
          />
          <div class="min-w-0">
            <h3 class="leading-tight font-semibold" translate="no">{{ entry.company }}</h3>
            <p class="mt-1 text-sm leading-snug text-muted">{{ t.entries[entry.id].role }}</p>
            <p class="mt-1 text-sm text-muted tabular-nums" data-allow-mismatch="text">{{ formatPeriod(entry, t.entry.since) }}</p>
          </div>
        </div>

        <div class="max-w-[36rem]">
          <p class="text-[0.9375rem] leading-relaxed">{{ t.entries[entry.id].summary }}</p>

          <dl v-if="entry.stats" class="mt-4 flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-8">
            <div v-for="stat in entry.stats" :key="stat.key" class="flex flex-col-reverse">
              <dt class="text-[0.8125rem] text-muted">{{ t.entry.stats[stat.key] }}</dt>
              <dd class="text-lg font-semibold tracking-tight" data-allow-mismatch="text">
                {{ formatCount(stat.value) }}
              </dd>
            </div>
          </dl>

          <p class="mt-3 flex flex-wrap items-center gap-x-4 text-sm">
            <a
              v-if="entry.url"
              :href="entry.url"
              class="inline-flex items-center gap-0.5 py-1.5 font-medium text-accent hover:underline hover:underline-offset-4"
              target="_blank"
              rel="noopener"
            >
              {{ linkLabel(entry) }}<ArrowUpRightIcon class="size-4" aria-hidden="true" />
            </a>
            <a
              v-for="link in entry.links"
              :key="link.url"
              :href="link.url"
              class="inline-flex items-center gap-0.5 py-1.5 font-medium text-accent hover:underline hover:underline-offset-4"
              target="_blank"
              rel="noopener"
            >
              {{ link.label }}<ArrowUpRightIcon class="size-4" aria-hidden="true" />
            </a>
            <span v-if="t.entries[entry.id].proof" class="text-muted">
              {{ t.entries[entry.id].proof }}
            </span>
          </p>

          <EntryDetails class="mt-3" :entry="entry" />
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.company:focus {
  outline: none;
}

.company:focus h3 {
  color: var(--accent);
}
</style>
