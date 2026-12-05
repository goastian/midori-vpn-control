<script setup lang="ts">
defineProps<{ name: string }>()

const paths: Record<string, string> = {
  wireguard: 'M13 2 4 14h7l-1 8 10-13h-7l1-7Z',
  chart: 'M4 4v16h16M8 15l4-5 4 3 4-7',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z',
  devices: 'M3 4h14v11H3zM7 19h6M10 15v4M17 10h4v10h-6v-5',
  lock: 'M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4M12 14v3',
  mesh: 'M7 5h10M5 7v10M19 7v10M7 19h10M3 3h4v4H3zM17 3h4v4h-4zM3 17h4v4H3zM17 17h4v4h-4z',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
  check: 'm5 12 4 4L19 6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'm6 6 12 12M6 18 18 6',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
  logout: 'M9 4H4v16h5m5-12 4 4-4 4m-6-4h13',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  'arrow-down': 'M12 4v16m-6-6 6 6 6-6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  support: 'M4 14v-3a8 8 0 0 1 16 0v3M4 12H2v7h5v-7H4Zm16 0h2v7h-5v-7h3ZM20 19a4 4 0 0 1-4 4h-4',
  pause: 'M9 5v14M15 5v14',
  play: 'm8 4 12 8-12 8V4Z',
  wifi: 'M3 8a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0M12 20h.01',
  account: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a8 8 0 0 1 16 0v2',
  power: 'M12 2v10M6 5a9 9 0 1 0 12 0',
  windows: 'm3 5 8-1v7H3V5Zm10-1 8-1v8h-8V4ZM3 13h8v7l-8-1v-6Zm10 0h8v8l-8-1v-7Z',
  apple:
    'M15 3c-2 0-3 2-3 4 2 0 4-2 3-4ZM12 8c-3-2-7-1-8 3-1 4 2 10 5 10l3-1 3 1c2 0 4-3 5-5-4-2-4-5-1-7-2-2-5-2-7-1Z',
  linux: 'M8 11V7a4 4 0 0 1 8 0v4l3 6-2 4-5-1-5 1-2-4 3-6Zm2-3h.01M14 8h.01m-4 3 2 1 2-1',
}
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="paths[name] || paths.globe" />
  </svg>
</template>
