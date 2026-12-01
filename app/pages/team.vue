<script setup lang="ts">
const { locale, t } = useI18n()
const lang = computed(() => locale.value as 'en' | 'id')

const { data: team } = await useAsyncData('team', () => queryCollection('team').first())

useSeoMeta({
  title: () => t('team.title'),
  description: () => t('team.description')
})
</script>

<template>
  <div class="notebook">
    <NbCell>
      <div class="md"><h1>{{ t('team.title') }}</h1></div>
      <p class="md-subtitle">{{ t('team.description') }}</p>
    </NbCell>

    <template v-if="team">
      <NbCell code="lab.lead()" typed>
        <div class="team-lead">
          <p class="stdout team-log stream">{{ team.lead.role[lang] }}</p>
          <h2 class="team-name stream" style="--i: 1">{{ team.lead.name }}</h2>
          <p class="team-degrees stream" style="--i: 2">{{ team.lead.degrees }}</p>
        </div>
      </NbCell>

      <NbCell code="lab.coordinators()">
        <dl class="team-kv">
          <div v-for="(person, i) in team.coordinators" :key="person.name" class="stream" :style="{ '--i': i }">
            <dt>{{ person.role[lang] }}</dt>
            <dd>{{ person.name }}</dd>
          </div>
        </dl>
      </NbCell>

      <NbCell>
        <div class="md"><h2>{{ t('team.clusters') }}</h2></div>
      </NbCell>

      <NbCell v-for="(cluster, n) in team.clusters" :key="cluster.name" :code="`lab.cluster(${n + 1})`">
        <div class="team-cluster">
          <div>
            <h3 class="team-field stream">{{ cluster.name }}</h3>
            <dl class="team-kv mt-6">
              <div class="stream" style="--i: 1">
                <dt>{{ t('team.lead') }}</dt>
                <dd>{{ cluster.lead }}</dd>
              </div>
              <div class="stream" style="--i: 2">
                <dt>{{ t('team.members') }}</dt>
                <dd>{{ cluster.members.join(' · ') }}</dd>
              </div>
            </dl>
          </div>
          <div>
            <ul class="stdout">
              <li v-for="(topic, i) in cluster.topics[lang]" :key="topic" class="team-log stream" :style="{ '--i': i + 1 }">{{ topic }}</li>
            </ul>
            <p class="team-about stream" :style="{ '--i': cluster.topics[lang].length + 1 }">{{ cluster.about[lang] }}</p>
          </div>
        </div>
      </NbCell>
    </template>
  </div>
</template>
