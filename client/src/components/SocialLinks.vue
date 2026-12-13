<script setup lang="ts">
import { Mail } from 'lucide-vue-next'
import github from 'simple-icons/icons/github.svg'
import { profile } from '../content'
</script>

<template>
  <div class="socials">
    <a :href="profile.github" aria-label="GitHub" title="GitHub" target="_blank" rel="noopener noreferrer">
      <img :src="github" width="25" height="25" alt="" />
    </a>
    <a :href="profile.linkedin" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45H16.9v-5.57c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.73 3.73 0 0 1 3.36-1.84c3.6 0 4.28 2.38 4.28 5.47zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.13 20.45H3.56V9h3.57zM22.22 0H1.78A1.77 1.77 0 0 0 0 1.74v20.51C0 23.22.8 24 1.78 24h20.44A1.77 1.77 0 0 0 24 22.25V1.74C24 .78 23.2 0 22.22 0z"/>
      </svg>
    </a>
    <a :href="'mailto:' + profile.email" aria-label="Email Raymond" title="Email Raymond">
      <Mail :size="28" :stroke-width="1.9"/>
    </a>
  </div>
</template>
