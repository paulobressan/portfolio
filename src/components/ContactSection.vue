<script setup lang="ts">
import { CheckIcon, DocumentDuplicateIcon } from "@heroicons/vue/20/solid";
import { ref } from "vue";
import { profile } from "@/data/profile";
import { t } from "@/i18n";

const copied = ref(false);
let resetTimer: ReturnType<typeof setTimeout> | undefined;

/** Set at build time, so the prerendered page and the browser agree. */
const BUILD_YEAR = __BUILD_YEAR__;

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email);
    copied.value = true;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => (copied.value = false), 2500);
  } catch {
    // Clipboard blocked: the address is visible and can be selected.
  }
}
</script>

<template>
  <section id="contact" class="wrap pt-8 pb-20 sm:pb-28">
    <div class="rounded-3xl bg-ink px-5 py-9 text-page sm:px-12 sm:py-14">
      <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">{{ t.contact.title }}</h2>
      <p class="mt-3 max-w-[34rem] opacity-75">{{ t.contact.text }}</p>

      <div class="mt-8 flex items-center gap-2 sm:gap-3">
        <a
          :href="`mailto:${profile.email}`"
          class="btn bg-page text-ink hover:opacity-90 sm:text-base"
        >
          {{ profile.email }}
        </a>
        <button
          type="button"
          class="btn cursor-pointer border border-current/25 hover:border-current/60 max-sm:w-11 max-sm:justify-center max-sm:px-0"
          @click="copyEmail"
        >
          <CheckIcon v-if="copied" class="size-4" aria-hidden="true" />
          <DocumentDuplicateIcon v-else class="size-4" aria-hidden="true" />
          <span class="max-sm:sr-only" aria-live="polite">{{ copied ? t.contact.copied : t.contact.copy }}</span>
        </button>
      </div>

      <ul class="mt-6 grid grid-cols-[auto_auto] justify-start gap-x-8 text-sm whitespace-nowrap opacity-80 sm:flex sm:gap-x-6">
        <li><a :href="`tel:${profile.phone}`" class="link inline-block py-2">{{ profile.phoneLabel }}</a></li>
        <li><a :href="profile.linkedIn" class="link inline-block py-2" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a :href="profile.github" class="link inline-block py-2" target="_blank" rel="noopener">GitHub</a></li>
        <li><a :href="profile.x" class="link inline-block py-2" target="_blank" rel="noopener">X</a></li>
      </ul>
    </div>
    <p class="mt-8 text-center text-sm text-muted">© {{ BUILD_YEAR }} {{ profile.name }}</p>
  </section>
</template>
