<script setup lang="ts">
import { onMounted, onUnmounted, ref, nextTick } from 'vue'
import { Check, Menu, X, MessageCircle, LayoutGrid } from 'lucide-vue-next'
import { stack, packages, management } from './content'
import Brand from './components/Brand.vue'
import SocialLinks from './components/SocialLinks.vue'
import SectionTitle from './components/SectionTitle.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'

const nav = ['Home', 'Projects', 'About', 'Pricing']
const menu = ref(false)
const menuButton = ref<HTMLButtonElement>()
const active = ref('home')
const contact = ref<InstanceType<typeof Contact>>()
const sections = ['home', 'projects', 'about', 'pricing', 'contact']
function updateSection() {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3
  active.value = atBottom
    ? 'contact'
    : ([...sections]
        .reverse()
        .find(
          (id) =>
            (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <=
            innerHeight * 0.35,
        ) ?? 'home')
}
function dismissMenu() {
  if (!menu.value) return
  menu.value = false
  menuButton.value?.focus()
}
function closeMenuOutside(event: Event) {
  if (!(event.target as Element)?.closest('header')) menu.value = false
}
onMounted(async () => {
  await nextTick()
  const id = location.hash.slice(1)
  if (sections.includes(id)) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  updateSection()
  window.addEventListener('scroll', updateSection, { passive: true })
  window.addEventListener('resize', updateSection)
  document.addEventListener('pointerdown', closeMenuOutside)
  document.addEventListener('focusin', closeMenuOutside)
})
onUnmounted(() => {
  window.removeEventListener('scroll', updateSection)
  window.removeEventListener('resize', updateSection)
  document.removeEventListener('pointerdown', closeMenuOutside)
  document.removeEventListener('focusin', closeMenuOutside)
})
</script>

<template>
  <a href="#main" class="skip">Skip to content</a>
  <header @keydown.esc="dismissMenu" :class="{ expanded: menu }">
    <div class="shell header-content">
      <Brand @click="menu = false" />
      <button
        ref="menuButton"
        class="menu-toggle"
        type="button"
        aria-controls="navigation"
        :aria-expanded="menu"
        :aria-label="menu ? 'Close menu' : 'Open menu'"
        @click="menu = !menu"
      >
        <X v-if="menu" /><Menu v-else />
      </button>
      <nav id="navigation" :class="{ open: menu }" aria-label="Main">
        <a
          v-for="name in nav"
          :key="name"
          :href="'#' + name.toLowerCase()"
          :aria-current="active === name.toLowerCase() ? 'location' : undefined"
          @click="menu = false"
        >
          {{ name }}
          <svg viewBox="0 0 64 8" preserveAspectRatio="none" aria-hidden="true">
            <path
              fill="currentColor"
              d="M1 5.1C18 .7 44 -.5 62 3c2.3.4 1.9 3.4-.7 3.2-20.4-1.8-41.4-.6-59 1.4C.6 8-.7 5.8 1 5.1Z"
            />
          </svg>
        </a>
      </nav>
      <a class="pill dark talk" href="#contact" @click="menu = false">
        <MessageCircle :size="19" :stroke-width="2.1" />Let’s talk
      </a>
    </div>
  </header>

  <main id="main">
    <section id="home" class="hero shell" aria-labelledby="headline">
      <div class="intro">
        <p class="greeting">
          <svg
            class="wave"
            viewBox="0 0 40 40"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.85"
          >
            <g transform="rotate(-26 20 20)">
              <path
                fill="var(--orange)"
                d="M9 24V13c0-3.7 4.8-3.8 4.8.1V8.4c0-3.7 5-3.8 5-.1V6.7c0-3.8 5-3.8 5-.1v3c0-3.6 4.9-3.7 4.9 0v13.7l3.4-3.1c3.4-2.9 6.3.4 3.8 3.4l-7 8.3c-1.9 2.3-5.1 4.1-9 4.1C13 36 9 31.7 9 24Z"
              />
              <path d="M13.8 13v6M18.8 8v10.2m5-8.7v9.1m4.9 4.7c-4.7-.3-7.3 2.3-7.6 6.1" />
            </g>
            <path
              d="M3 22.7c.2 3.4 1.9 6.7 4.1 8.4m-5.8-2.8c.3 1.8 1.4 3 2.1 3.6M25 3.5c3.3.6 6.3 3.2 7.7 6m-1.8-7.8c2 .9 3.4 2.2 4.2 3.9"
            />
          </svg>
          Hey, I’m Raymond
        </p>
        <h1 id="headline">Full-Stack <br />Developer<span>.</span></h1>
        <p class="lead">
          I build websites, web apps and dashboards for businesses in KwaMhlanga and Pretoria.
          I also work with clients remotely.
        </p>
        <div class="hero-actions">
          <a class="pill orange" href="#projects"
            ><LayoutGrid :size="19" :stroke-width="2.25" />View projects</a
          >
          <span class="divider"></span>
          <SocialLinks />
        </div>
      </div>
      <img
        class="computer illustration"
        src="/terminal.webp"
        srcset="/terminal-720.webp 720w, /terminal.webp 1402w"
        sizes="(max-width: 752px) min(83vw, 416px), min(42vw, 572px)"
        width="1402"
        height="1122"
        fetchpriority="high"
        alt="Illustration of a retro cream and orange computer displaying a terminal prompt"
      />
    </section>

    <div class="tech-band" role="group" aria-label="My tech stack">
      <ul class="shell stack">
        <li v-for="tech in stack" :key="tech.name">
          <img :src="tech.icon" alt="" width="32" height="32" />
          {{ tech.name }}
        </li>
      </ul>
    </div>

    <Projects />
    <section id="about" class="section lined">
      <div class="shell bio">
        <img
          class="illustration"
          src="/coffee.webp"
          width="1000"
          height="667"
          alt=""
          loading="lazy"
        />
        <div>
          <SectionTitle>About me</SectionTitle>
          <p>
            I’m Raymond, a full-stack web developer. I like figuring out how a business works and
            turning that into software people find easy to use, from a restaurant menu to a project
            dashboard.
          </p>
          <p>
            I work with JavaScript, Python, Vue, React, Node.js, Express and MongoDB. I’m also
            learning more about TypeScript, SQL, C, C++ and Java.
          </p>
        </div>
      </div>
    </section>

    <section id="pricing" class="shell section">
      <SectionTitle>Web development pricing</SectionTitle>
      <div class="prices grid">
        <article v-for="item in packages" :key="item.name">
          <component :is="item.icon" class="service-icon" :size="34" :stroke-width="1.75" />
          <h3>{{ item.name }}</h3>
          <p>{{ item.description }}</p>
          <div class="cost">
            From <strong>R{{ item.price }}</strong>
          </div>
          <ul>
            <li v-for="feature in item.features" :key="feature">
              <Check :size="18" :stroke-width="2.5" aria-hidden="true" />{{ feature }}
            </li>
          </ul>
          <a
            class="pill outline"
            href="#contact"
            @click="contact?.chooseService(item.name)"
            :aria-label="'Enquire about ' + item.name"
          >
            Enquire about this package
          </a>
        </article>
      </div>
      <div class="price-note">
        <p>
          Every package includes six months of support for minor edits and fixes.
          Extra website pages cost R250 each.
        </p>
        <p>
          <strong>{{ management.name }}</strong> is optional with every website package
          at <strong>R{{ management.monthlyPrice }} per month</strong>.
        </p>
      </div>
    </section>
    <Contact ref="contact" />
  </main>
  <footer>
    <div class="shell">
      <Brand />
      <span data-allow-mismatch="text">© {{ new Date().getFullYear() }} RaymondtDev</span>
      <SocialLinks />
    </div>
  </footer>
</template>
