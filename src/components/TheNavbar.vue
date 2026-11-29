<script setup lang="ts">
import { Bars2Icon, XMarkIcon } from "@heroicons/vue/24/outline";
import { onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import { profile } from "@/data/profile";
import { t } from "@/i18n";
import LanguageSwitch from "./LanguageSwitch.vue";
import ThemeToggle from "./ThemeToggle.vue";

const sections = [
  { label: t.nav.companies, id: "companies" },
  { label: t.nav.engineering, id: "experience" },
  { label: t.nav.skills, id: "skills" },
  { label: t.nav.contact, id: "contact" },
];

const open = ref(false);
const menuButton = useTemplateRef("menuButton");

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    open.value = false;
    menuButton.value?.focus();
  }
}

onMounted(() => document.addEventListener("keydown", onKeydown));
onUnmounted(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line/70 bg-page/80 backdrop-blur-md">
    <div class="wrap flex h-16 items-center justify-between gap-2">
      <a href="#main" class="font-semibold tracking-tight whitespace-nowrap">{{ profile.name }}</a>

      <nav class="ml-auto hidden md:block" :aria-label="t.a11y.sections">
        <ul class="flex gap-6 text-sm">
          <li v-for="section in sections" :key="section.id">
            <a :href="`#${section.id}`" class="block py-2 text-muted transition-colors hover:text-ink">
              {{ section.label }}
            </a>
          </li>
        </ul>
      </nav>

      <div class="flex items-center md:ml-4">
        <LanguageSwitch />
        <ThemeToggle />
        <button
          ref="menuButton"
          type="button"
          class="-mr-2 grid size-9 cursor-pointer sm:size-11 place-items-center md:hidden"
          :aria-label="t.a11y.menu"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          @click="open = !open"
        >
          <XMarkIcon v-if="open" class="size-6" aria-hidden="true" />
          <Bars2Icon v-else class="size-6" aria-hidden="true" />
        </button>
      </div>
    </div>

    <nav v-show="open" id="mobile-menu" class="md:hidden" :aria-label="t.a11y.sections">
      <ul class="wrap border-t border-line py-3">
        <li v-for="section in sections" :key="section.id">
          <a :href="`#${section.id}`" class="block py-3 text-lg font-medium" @click="open = false">
            {{ section.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
