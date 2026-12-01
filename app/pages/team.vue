<script setup lang="ts">
const { locale } = useI18n()

const { data: team } = await useAsyncData('team', () =>
  queryCollection('team').path(`/team/${locale.value}`).first(), { watch: [locale] })

useSeoMeta({
  title: () => team.value?.title,
  description: () => team.value?.description
})
</script>

<template>
  <div v-if="team" class="notebook">
    <NbCell>
      <div class="md"><h1>{{ team.title }}</h1></div>
      <p class="md-subtitle">{{ team.description }}</p>
    </NbCell>
    <NbCell code="lab.team()">
      <ContentRenderer :value="team" class="prose-nb" />
    </NbCell>
  </div>
</template>
