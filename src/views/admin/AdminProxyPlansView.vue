<script setup lang="ts">
import ProxyDataAdmin from '../../components/ProxyDataAdmin.vue'
import { useProxyDataCopy } from '../../lib/proxy-data-copy'
const copy = useProxyDataCopy()
</script>

<template>
  <main class="space-y-4">
    <h1 class="text-3xl font-bold text-white">{{ copy.title }}</h1>
    <ProxyDataAdmin />
  </main>
</template>
