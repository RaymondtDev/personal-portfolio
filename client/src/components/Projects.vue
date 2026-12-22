<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { Globe, Plus, X } from 'lucide-vue-next'
import github from 'simple-icons/icons/github.svg'
import { profile, projects, type Project } from '../content'
import SectionTitle from './SectionTitle.vue'

const modal = ref<HTMLDialogElement>()
const selected = ref<Project>()
async function show(project: Project) {
  selected.value = project
  await nextTick()
  modal.value?.showModal()
}
</script>

<template>
  <section id="projects" class="shell section">
    <div class="section-heading">
      <SectionTitle>Selected projects</SectionTitle>
      <a :href="profile.github" class="text-link" target="_blank" rel="noopener noreferrer">
        <img :src="github" width="21" height="21" alt="" />View GitHub
      </a>
    </div>
    <div class="grid projects">
      <article v-for="p in projects" :key="p.name">
        <h3>
          <a
            class="project"
            :href="p.demo || profile.github + '/' + p.repository"
            @click.exact.prevent="show(p)"
            aria-haspopup="dialog"
            :aria-label="'View ' + p.name + ' project details'"
          >
            <span class="canvas" :style="{ background: p.color }">
              <span class="browser">
                <span class="dots" aria-hidden="true"></span>
                <img :src="p.file" :alt="p.alt" width="1366" :height="p.height" loading="lazy" />
              </span>
            </span>
            <span class="project-name">{{ p.name }}<Plus :size="24" /></span>
          </a>
        </h3>
        <p>{{ p.category }}</p>
      </article>
    </div>
    <dialog
      ref="modal"
      aria-labelledby="project-title"
      @click.self="modal?.close()"
      @close="selected = undefined"
    >
      <div v-if="selected" class="details">
        <div class="detail-header">
          <h3 id="project-title">{{ selected.name }}</h3>
          <button
            class="close"
            type="button"
            @click="modal?.close()"
            aria-label="Close project details"
            autofocus
          >
            <X />
          </button>
        </div>
        <img :src="selected.file" :alt="selected.alt" width="1366" :height="selected.height" />
        <p>{{ selected.description }}</p>
        <div class="links">
          <a
            v-if="selected.demo"
            :href="selected.demo"
            class="pill orange"
            target="_blank"
            rel="noopener noreferrer"
            ><Globe :size="19" />Live demo</a
          >
          <a
            :href="profile.github + '/' + selected.repository"
            class="pill outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img :src="github" alt="" width="20" height="20" />Source code
          </a>
        </div>
      </div>
    </dialog>
  </section>
</template>
