<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { z } from 'zod'
import { api } from '../lib/api'
import { useLocale } from '../lib/i18n'
import { useProxyDataCopy } from '../lib/proxy-data-copy'

const props = defineProps<{ userId?: string }>()
const copy = useProxyDataCopy()
const { formatDateTime, locale, t } = useLocale()
const endpoint = '/api/v1/admin/proxy-plans'
const bytesPerGB = 1_000_000_000

const promotionSchema = z.object({
  id: z.uuid(),
  starts_at: z.iso.datetime({ offset: true }),
  ends_at: z.iso.datetime({ offset: true }),
  extra_bytes: z.number().int().nonnegative(),
  note: z.string(),
  revoked_at: z.iso.datetime({ offset: true }).optional(),
})
const responseSchema = z.object({
  free_limit_bytes: z.number().int().positive(),
  promotions: z.array(promotionSchema),
})
type Promotion = z.infer<typeof promotionSchema>

const baseGB = ref<number | ''>('')
const promotions = ref<Promotion[]>([])
const unlimited = ref(true)
const extraGB = ref<number | ''>(1)
const hours = ref<number | ''>(24)
const startsAt = ref('')
const note = ref('')
const loading = ref(true)
const saving = ref(false)
const loadFailed = ref(false)
const error = ref('')
const message = ref('')
let revision = 0
let previousPromotion: { payload: string; id: string } | undefined

const unitFormatter = computed(() => new Intl.NumberFormat(locale.value, {
  style: 'unit',
  unit: 'gigabyte',
  maximumFractionDigits: 3,
}))

async function load() {
  const request = ++revision
  loading.value = true
  loadFailed.value = false
  try {
    const query = props.userId ? '?' + new URLSearchParams({ user_id: props.userId }) : ''
    const data = await api.validated(endpoint + query, responseSchema)
    if (request !== revision) return
    baseGB.value = data.free_limit_bytes / bytesPerGB
    promotions.value = data.promotions
  } catch {
    if (request === revision) loadFailed.value = true
  } finally {
    if (request === revision) loading.value = false
  }
}

watch(() => props.userId, () => { void load() }, { immediate: true })

function state(promotion: Promotion) {
  if (promotion.revoked_at) return 'revoked'
  const now = Date.now()
  if (Date.parse(promotion.starts_at) > now) return 'scheduled'
  return Date.parse(promotion.ends_at) <= now ? 'expired' : 'active'
}

async function save(action: () => Promise<unknown>, success: string) {
  if (saving.value) return
  saving.value = true
  error.value = ''
  message.value = ''
  try {
    await action()
    message.value = success
    await load()
  } catch {
    error.value = copy.value.saveError
  } finally {
    saving.value = false
  }
}

function saveBase() {
  void save(() => api.put(endpoint, {
    free_limit_bytes: Math.round(Number(baseGB.value) * bytesPerGB),
  }), copy.value.limitSaved)
}

function createPromotion() {
  void save(async () => {
    const promotion = {
      user_id: props.userId,
      starts_at: startsAt.value ? new Date(startsAt.value).toISOString() : undefined,
      duration_hours: Number(hours.value),
      extra_bytes: unlimited.value ? 0 : Math.round(Number(extraGB.value) * bytesPerGB),
      note: note.value.trim(),
    }
    const payload = JSON.stringify(promotion)
    if (previousPromotion?.payload !== payload) {
      previousPromotion = { payload, id: crypto.randomUUID() }
    }
    await api.post(endpoint + '/promotions', { ...promotion, request_id: previousPromotion.id })
    previousPromotion = undefined
    note.value = ''
    startsAt.value = ''
  }, props.userId ? copy.value.rewardSaved : copy.value.promotionSaved)
}

function revoke(id: string) {
  void save(() => api.delete(endpoint + '/promotions/' + id), copy.value.revokedMessage)
}
</script>

<template>
  <section class="space-y-4" :aria-busy="loading || saving">
    <h2 v-if="userId" class="text-xl font-semibold text-white">{{ copy.reward }}</h2>
    <p v-else class="text-sm text-slate-400">{{ copy.globalHelp }}</p>
    <p v-if="message" role="status" class="text-sm text-emerald-300">{{ message }}</p>
    <p v-if="error" role="alert" class="text-sm text-rose-300">{{ error }}</p>
    <div v-if="loadFailed" class="flex flex-wrap items-center gap-3">
      <p role="alert" class="text-sm text-rose-300">{{ copy.loadError }}</p>
      <button class="plan-secondary" type="button" @click="load">{{ t('common.retry') }}</button>
    </div>
    <template v-else-if="!loading || baseGB !== ''">
      <form v-if="!userId" class="plan-card space-y-3" @submit.prevent="saveBase">
        <h2 class="font-semibold text-white">{{ copy.base }}</h2>
        <label class="plan-label">
          {{ copy.gigabytes }}
          <input v-model.number="baseGB" class="plan-field" type="number" min="0.001" max="1000000" step="0.001" required />
        </label>
        <button class="plan-primary" type="submit" :disabled="saving || loading">{{ copy.save }}</button>
      </form>

      <form class="plan-card space-y-3" @submit.prevent="createPromotion">
        <h3 class="font-semibold text-white">{{ userId ? copy.rewardForm : copy.promotion }}</h3>
        <div class="grid gap-3 md:grid-cols-2">
          <label class="plan-label">
            {{ copy.benefit }}
            <select v-model="unlimited" class="plan-field">
              <option :value="true">{{ copy.unlimited }}</option>
              <option :value="false">{{ copy.extra }}</option>
            </select>
          </label>
          <label v-if="!unlimited" class="plan-label">
            {{ copy.gigabytes }}
            <input v-model.number="extraGB" class="plan-field" type="number" min="0.001" max="1000000" step="0.001" required />
          </label>
          <label class="plan-label">
            {{ copy.hours }}
            <input v-model.number="hours" class="plan-field" type="number" min="1" max="8784" step="1" required />
          </label>
          <label class="plan-label">
            {{ copy.start }}
            <input v-model="startsAt" class="plan-field" type="datetime-local" />
            <small class="text-slate-400">{{ copy.immediate }}</small>
          </label>
          <label class="plan-label">
            {{ copy.note }}
            <input v-model="note" class="plan-field" type="text" maxlength="240" />
          </label>
        </div>
        <button class="plan-primary" type="submit" :disabled="saving || loading">{{ userId ? copy.grant : copy.create }}</button>
      </form>

      <p v-if="!promotions.length" class="text-sm text-slate-400">{{ userId ? copy.emptyRewards : copy.empty }}</p>
      <ul v-else class="plan-card divide-y divide-slate-800">
        <li v-for="promotion in promotions" :key="promotion.id" class="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
          <div class="min-w-0 space-y-1">
            <p class="text-sm font-semibold text-white">
              {{ promotion.extra_bytes ? '+' + unitFormatter.format(promotion.extra_bytes / bytesPerGB) : copy.unlimited }}
              <span class="ml-2 font-normal text-slate-400">{{ copy[state(promotion)] }}</span>
            </p>
            <p class="text-xs text-slate-400">{{ formatDateTime(promotion.starts_at) }} · {{ formatDateTime(promotion.ends_at) }}</p>
            <p v-if="promotion.note" class="break-words text-sm text-slate-300">{{ promotion.note }}</p>
          </div>
          <button
            v-if="state(promotion) === 'active' || state(promotion) === 'scheduled'"
            class="plan-secondary"
            type="button"
            :disabled="saving || loading"
            @click="revoke(promotion.id)"
          >
            {{ copy.revoke }}
          </button>
        </li>
      </ul>
    </template>
  </section>
</template>

<style scoped>
.plan-card { border: 1px solid #243247; border-radius: 1rem; padding: 1.1rem; background: #111d2e; }
.plan-label { display: grid; gap: .3rem; color: #e2e8f0; font-size: .875rem; justify-items: start; }
.plan-field { width: 100%; max-width: 26rem; border: 1px solid #52627b; border-radius: .4rem; background: #0f172a; color: #f8fafc; padding: .5rem .65rem; color-scheme: dark; }
.plan-primary, .plan-secondary { min-height: 2.3rem; border-radius: .4rem; padding: .35rem .7rem; font-size: .875rem; font-weight: 600; }
.plan-primary { background: #67e8f9; color: #0b2635; }
.plan-secondary { border: 1px solid #52627b; color: #f8fafc; }
button:disabled { opacity: .55; }
</style>
