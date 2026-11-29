<script setup lang="ts">
import { onMounted } from "vue";
import CompaniesSection from "./components/CompaniesSection.vue";
import ContactSection from "./components/ContactSection.vue";
import ExperienceSection from "./components/ExperienceSection.vue";
import HeroSection from "./components/HeroSection.vue";
import SkillsSection from "./components/SkillsSection.vue";
import TheNavbar from "./components/TheNavbar.vue";
import { t } from "./i18n";
import { openEntry } from "./openEntry";

// A link to a company or job (#tapper) opens its details, which the browser cannot do by itself.
onMounted(() => {
  try {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) openEntry(id);
  } catch {
    // Malformed hash: ignore it.
  }
});
</script>

<template>
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-page"
  >
    {{ t.a11y.skip }}
  </a>
  <TheNavbar />
  <main id="main" tabindex="-1" class="overflow-x-clip outline-none">
    <HeroSection />
    <CompaniesSection />
    <ExperienceSection />
    <SkillsSection />
    <ContactSection />
  </main>
</template>
