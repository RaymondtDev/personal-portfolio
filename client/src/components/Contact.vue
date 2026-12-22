<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { Mail, Phone, Copy, Check } from 'lucide-vue-next'
import whatsapp from 'simple-icons/icons/whatsapp.svg'
import SectionTitle from './SectionTitle.vue'
import { profile } from '../content'

const form = reactive({ name: '', email: '', phone: '', message: '' })
const service = ref('')
const originalSite = ref(true)
onMounted(() => {
  originalSite.value = window.location.origin === profile.origin
})
const status = ref('')
const copied = ref(false)
const busy = ref(false)
const channel = ref<'email' | 'whatsapp'>('email')
const subject = computed(() => (service.value || 'Website') + ' enquiry from ' + form.name)
const body = computed(() =>
  ['Hi Raymond,', '', form.message, '', form.name, form.email, form.phone].join('\n').trim(),
)

function chooseService(name: string) {
  if (!form.message || form.message === preset(service.value)) form.message = preset(name)
  service.value = name
  status.value = ''
}
function preset(name: string) {
  return 'I’m interested in the ' + name + ' package. Could we discuss my project?'
}
defineExpose({ chooseService })
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 2400)
  } catch {
    status.value = 'Select and copy the email address manually.'
  }
}
async function submit() {
  if (busy.value) return
  if (!form.name.trim() || !form.message.trim()) {
    status.value = 'Please enter your name and a message.'
    return
  }
  if (channel.value === 'whatsapp') {
    window.open(
      profile.whatsapp + '?text=' + encodeURIComponent(subject.value + '\n\n' + body.value),
      '_blank',
      'noopener,noreferrer',
    )
    status.value = 'Finish sending your message in WhatsApp. Your draft stays here.'
    return
  }
  if (!originalSite.value) {
    window.location.href =
      'mailto:' +
      profile.email +
      '?subject=' +
      encodeURIComponent(subject.value) +
      '&body=' +
      encodeURIComponent(body.value)
    status.value =
      'Send the draft in your email app. If it didn’t open, copy my email address or try WhatsApp.'
    return
  }
  busy.value = true
  try {
    const result = await fetch('https://personal-portfolio-r5h8.onrender.com/send-mail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        message: service.value ? subject.value + '\n' + form.message : form.message,
      }),
      signal: AbortSignal.timeout(45000),
    })
    if (!result.ok) throw new Error('Message delivery failed')
    status.value = 'Thanks for getting in touch. Your message has been sent.'
    Object.assign(form, { name: '', email: '', phone: '', message: '' })
    service.value = ''
  } catch {
    status.value =
      'I couldn’t confirm delivery. Your draft is still here. Please try email or WhatsApp.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section id="contact" class="section lined">
    <div class="shell contact-content">
      <div>
        <SectionTitle>Let’s talk</SectionTitle>
        <p>
          I’m available for local projects around KwaMhlanga, Mpumalanga and Pretoria, Gauteng.
          If you’re based elsewhere, we can work together remotely.
        </p>
        <p>Tell me what you’d like to build and when you need it.</p>
        <div class="contact-links">
          <div>
            <a :href="'mailto:' + profile.email"><Mail :size="21" />{{ profile.email }}</a>
            <button
              type="button"
              @click="copyEmail"
              :aria-label="copied ? 'Email copied' : 'Copy email address'"
              title="Copy email address"
            >
              <Check v-if="copied" :size="18" /><Copy v-else :size="18" />
            </button>
            <span class="copy-status" role="status">{{ copied ? 'Copied' : '' }}</span>
          </div>
          <a :href="'tel:' + profile.phone"><Phone :size="21" />066 133 1990</a>
          <a :href="profile.whatsapp" target="_blank" rel="noopener noreferrer"
            ><img :src="whatsapp" width="21" height="21" alt="" />WhatsApp</a
          >
        </div>
      </div>
      <form @submit.prevent="submit" @input="status = ''">
        <label
          >Your name<input
            v-model.trim="form.name"
            name="name"
            autocomplete="name"
            maxlength="80"
            required
        /></label>
        <label
          >Email<input
            v-model.trim="form.email"
            name="email"
            type="email"
            autocomplete="email"
            maxlength="150"
            required
        /></label>
        <label class="wide"
          ><span>Phone <small>(optional)</small></span
          ><input
            v-model.trim="form.phone"
            type="tel"
            name="phone"
            autocomplete="tel"
            maxlength="30"
        /></label>
        <label class="wide"
          >Message
          <textarea
            v-model="form.message"
            rows="4"
            maxlength="1200"
            name="message"
            required
          ></textarea>
        </label>
        <div class="links wide">
          <button class="pill orange" :disabled="busy" type="submit" @click="channel = 'email'">
            <Mail :size="19" />{{
              originalSite ? (busy ? 'Sending…' : 'Send message') : 'Open email app'
            }}
          </button>
          <button class="pill outline" type="submit" :disabled="busy" @click="channel = 'whatsapp'">
            <img :src="whatsapp" width="19" height="19" alt="" />WhatsApp
          </button>
        </div>
        <p class="wide status" role="status">
          {{
            status || (originalSite ? '' : 'Review and send your message in the app you choose.')
          }}
        </p>
      </form>
    </div>
  </section>
</template>
