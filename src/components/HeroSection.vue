<script setup lang="ts">
import { EnvelopeIcon } from "@heroicons/vue/20/solid";
import { profile } from "@/data/profile";
import { t } from "@/i18n";
import BrandIcon from "./BrandIcon.vue";
</script>

<template>
  <section class="wrap pt-14 pb-10 sm:pt-20 sm:pb-14">
    <div class="flex items-center gap-4">
      <img
        src="/paulo.jpg"
        alt=""
        width="64"
        height="64"
        class="size-16 shrink-0 rounded-full object-cover ring-1 ring-line"
      />
      <div>
        <h1 class="text-lg leading-tight font-semibold">{{ profile.name }}</h1>
        <p class="text-muted">{{ t.title }}</p>
      </div>
    </div>

    <p class="headline mt-10">{{ t.hero.headline }}</p>
    <p class="mt-5 max-w-[40rem] text-lg leading-relaxed text-muted">{{ t.hero.intro }}</p>

    <div class="mt-8 flex gap-2 sm:gap-3">
      <a :href="`mailto:${profile.email}`" class="btn btn-primary">
        <EnvelopeIcon class="size-4" aria-hidden="true" />
        {{ t.hero.email }}
      </a>
      <a :href="profile.linkedIn" class="btn btn-ghost max-sm:w-11 max-sm:justify-center max-sm:px-0" target="_blank" rel="noopener">
        <BrandIcon name="linkedin" class="size-4" />
        <span class="max-sm:sr-only">LinkedIn</span>
      </a>
      <a :href="profile.github" class="btn btn-ghost max-sm:w-11 max-sm:justify-center max-sm:px-0" target="_blank" rel="noopener">
        <BrandIcon name="github" class="size-4" />
        <span class="max-sm:sr-only">GitHub</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.headline {
  max-width: 20ch;
  font-size: clamp(2.25rem, 6vw, 3.5rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
}
</style>
