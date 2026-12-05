<script setup lang="ts">
import { useLocale } from '../lib/i18n'
const { locale } = useLocale()
</script>

<template>
  <main class="min-h-screen flex flex-col items-center justify-center gap-6 p-8 text-center">
    <p>404 · MidoriVPN</p>
    <h1 class="text-4xl">{{ locale === 'en' ? 'Page not found' : 'Página no encontrada' }}</h1>
    <p>
      {{
        locale === 'en'
          ? 'Check the address or return to the home page.'
          : 'Comprueba la dirección o vuelve al inicio.'
      }}
    </p>
    <a :href="locale === 'en' ? '/en/' : '/'" class="underline">{{
      locale === 'en' ? 'Back to home' : 'Volver al inicio'
    }}</a>
  </main>
</template>
