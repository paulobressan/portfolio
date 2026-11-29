<script setup lang="ts">
import { courses, talks } from "@/data/education";
import { skills } from "@/data/skills";
import { t } from "@/i18n";
import type { SkillGroup } from "@/types";

const groups = [
  ...(Object.keys(skills) as SkillGroup[]).map((key) => ({
    label: t.skills.groups[key],
    items: skills[key],
  })),
  { label: t.skills.peopleTitle, items: t.skills.people },
  { label: t.skills.languagesTitle, items: t.skills.languages },
];
</script>

<template>
  <section id="skills" class="wrap py-12 sm:py-14">
    <h2 class="section-title">{{ t.skills.title }}</h2>
    <dl class="mt-8 divide-y divide-line border-y border-line">
      <div
        v-for="group in groups"
        :key="group.label"
        class="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[9rem_1fr]"
      >
        <dt class="text-sm font-semibold">{{ group.label }}</dt>
        <dd class="text-[0.9375rem] text-muted">{{ group.items.join(", ") }}</dd>
      </div>
    </dl>

    <div class="mt-16 grid gap-12 sm:grid-cols-2">
      <div>
        <h2 class="section-title">{{ t.learning.educationTitle }}</h2>
        <ul class="mt-6 space-y-4">
          <li v-for="course in courses" :key="course.id">
            <p class="font-medium">{{ t.learning.courses[course.id] }}</p>
            <p class="text-sm text-muted">
              {{ course.institution }}, {{ course.startYear }}–{{ course.endYear }}
            </p>
          </li>
        </ul>
      </div>
      <div>
        <h2 class="section-title">{{ t.learning.talksTitle }}</h2>
        <ul class="mt-6 space-y-3">
          <li v-for="talk in talks" :key="talk.id">
            <a :href="talk.url" class="link font-medium" target="_blank" rel="noopener">
              {{ t.learning.talks[talk.id] }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
