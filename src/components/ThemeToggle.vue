<template>
  <button class="theme-toggle" @click="toggleTheme" :aria-label="`Switch to ${nextTheme} mode`">
    <span class="theme-icon">
      {{ themeIcon }}
    </span>
    <span class="theme-text">{{ nextTheme }} mode</span>
  </button>
</template>

<script>
import { ref, computed, onMounted } from 'vue'

export default {
  name: 'ThemeToggle',
  setup() {
    const currentTheme = ref('light')

    const nextTheme = computed(() => {
      return currentTheme.value === 'light' ? 'dark' : 'light'
    })

    const themeIcon = computed(() => {
      return currentTheme.value === 'light' ? '🌙' : '☀️'
    })

    const toggleTheme = () => {
      currentTheme.value = nextTheme.value
      
      if (currentTheme.value === 'dark') {
        document.documentElement.classList.add('dark-theme')
        document.body.classList.add('dark-theme')
      } else {
        document.documentElement.classList.remove('dark-theme')
        document.body.classList.remove('dark-theme')
      }
      
      localStorage.setItem('theme', currentTheme.value)
    }

    onMounted(() => {
      const savedTheme = localStorage.getItem('theme') || 'light'
      currentTheme.value = savedTheme
      
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark-theme')
        document.body.classList.add('dark-theme')
      }
    })

    return {
      nextTheme,
      themeIcon,
      toggleTheme
    }
  }
}
</script>