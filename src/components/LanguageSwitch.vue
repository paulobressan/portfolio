<script setup lang="ts">
import { CheckIcon, ChevronDownIcon } from "@heroicons/vue/20/solid";
import { onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import { lang as current, t } from "@/i18n";
import { langs, meta } from "@/i18n/meta";
import type { Lang } from "@/types";

const names: Record<Lang, string> = {
  en: "English",
  pt: "Português",
  es: "Español",
};

const open = ref(false);
const root = useTemplateRef("root");
const button = useTemplateRef("button");

/** The last section whose top has passed under the header. */
function sectionInView() {
  const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")];
  return sections.filter((s) => s.getBoundingClientRect().top <= 120).at(-1)?.id;
}

function choose(event: MouseEvent, lang: Lang) {
  try {
    localStorage.setItem("lang", lang);
  } catch {
    // Storage blocked: the link still works.
  }
  const id = sectionInView();
  (event.currentTarget as HTMLAnchorElement).hash = id ? `#${id}` : "";
}

function close(focusButton = false) {
  open.value = false;
  if (focusButton) button.value?.focus();
}

function onPointerDown(event: PointerEvent) {
  if (open.value && !root.value?.contains(event.target as Node)) close();
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) close(true);
}

/**
 * Closes when keyboard focus moves outside, so Tab never leaves an orphan menu open.
 * A null relatedTarget (Safari clicks, clicks on padding) is left to the pointerdown handler.
 */
function onFocusOut(event: FocusEvent) {
  const next = event.relatedTarget as Node | null;
  if (next && !root.value?.contains(next)) open.value = false;
}

onMounted(() => {
  document.addEventListener("pointerdown", onPointerDown);
  document.addEventListener("keydown", onKeydown);
});
onUnmounted(() => {
  document.removeEventListener("pointerdown", onPointerDown);
  document.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <div ref="root" class="relative" @focusout="onFocusOut">
    <button
      ref="button"
      type="button"
      class="flex h-9 cursor-pointer items-center gap-1 rounded-md px-2.5 text-xs font-semibold text-muted hover:bg-surface hover:text-ink aria-expanded:bg-surface aria-expanded:text-ink"
      :aria-label="`${t.a11y.language}: ${names[current]}`"
      :aria-expanded="open"
      aria-controls="language-menu"
      @click="open = !open"
    >
      {{ current.toUpperCase() }}
      <ChevronDownIcon
        class="size-4 transition-transform motion-reduce:transition-none"
        :class="open && 'rotate-180'"
        aria-hidden="true"
      />
    </button>

    <ul
      v-show="open"
      id="language-menu"
      class="absolute right-0 top-full z-50 mt-1.5 min-w-40 rounded-xl border border-line bg-page p-1 shadow-lg shadow-black/5"
      :aria-label="t.a11y.language"
    >
      <li v-for="lang in langs" :key="lang">
        <a
          :href="meta[lang].path"
          :hreflang="meta[lang].htmlLang"
          :lang="meta[lang].htmlLang"
          :aria-current="lang === current ? 'true' : undefined"
          class="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-muted hover:bg-surface hover:text-ink aria-[current]:font-semibold aria-[current]:text-ink"
          @click="choose($event, lang)"
          @auxclick="choose($event, lang)"
        >
          {{ names[lang] }}
          <CheckIcon v-if="lang === current" class="size-4 text-accent" aria-hidden="true" />
        </a>
      </li>
    </ul>
  </div>
</template>
