import { computed } from 'vue'
import { useLocale } from './i18n'

const copy = {
  en: {
    title: 'Proxy plans', reward: 'Proxy rewards',
    base: 'Monthly free allowance', gigabytes: 'Data (GB)', save: 'Save allowance',
    globalHelp: 'Applies to free accounts on all browser proxy servers.',
    promotion: 'Schedule a promotion', rewardForm: 'Grant a reward',
    benefit: 'Benefit', unlimited: 'Unlimited data', extra: 'Extra data',
    hours: 'Duration (hours)', start: 'Starts at (local time)', immediate: 'Leave blank to start now.',
    note: 'Reason or internal note', create: 'Create promotion', grant: 'Grant reward',
    revoke: 'Revoke', active: 'Active', scheduled: 'Scheduled', expired: 'Expired', revoked: 'Revoked',
    empty: 'No promotions yet.', emptyRewards: 'No rewards yet.',
    loadError: 'Could not load the proxy plans.', saveError: 'Could not save the change.',
    limitSaved: 'Free allowance updated.', promotionSaved: 'Promotion created.',
    rewardSaved: 'Reward granted.', revokedMessage: 'Promotion revoked.',
  },
  es: {
    title: 'Planes del proxy', reward: 'Recompensas del proxy',
    base: 'Cuota gratuita mensual', gigabytes: 'Datos (GB)', save: 'Guardar cuota',
    globalHelp: 'Se aplica a las cuentas gratuitas en todos los servidores del proxy del navegador.',
    promotion: 'Programar una promoción', rewardForm: 'Conceder una recompensa',
    benefit: 'Beneficio', unlimited: 'Datos ilimitados', extra: 'Datos adicionales',
    hours: 'Duración (horas)', start: 'Inicio (hora local)', immediate: 'Deja el campo vacío para empezar ahora.',
    note: 'Motivo o nota interna', create: 'Crear promoción', grant: 'Conceder recompensa',
    revoke: 'Revocar', active: 'Activa', scheduled: 'Programada', expired: 'Vencida', revoked: 'Revocada',
    empty: 'Aún no hay promociones.', emptyRewards: 'Aún no hay recompensas.',
    loadError: 'No se pudieron cargar los planes del proxy.', saveError: 'No se pudo guardar el cambio.',
    limitSaved: 'Cuota gratuita actualizada.', promotionSaved: 'Promoción creada.',
    rewardSaved: 'Recompensa concedida.', revokedMessage: 'Promoción revocada.',
  },
  pt: {
    title: 'Planos do proxy', reward: 'Recompensas do proxy',
    base: 'Franquia gratuita mensal', gigabytes: 'Dados (GB)', save: 'Salvar franquia',
    globalHelp: 'Aplica-se às contas gratuitas em todos os servidores do proxy do navegador.',
    promotion: 'Agendar uma promoção', rewardForm: 'Conceder uma recompensa',
    benefit: 'Benefício', unlimited: 'Dados ilimitados', extra: 'Dados adicionais',
    hours: 'Duração (horas)', start: 'Início (hora local)', immediate: 'Deixe em branco para começar agora.',
    note: 'Motivo ou nota interna', create: 'Criar promoção', grant: 'Conceder recompensa',
    revoke: 'Revogar', active: 'Ativa', scheduled: 'Agendada', expired: 'Expirada', revoked: 'Revogada',
    empty: 'Ainda não há promoções.', emptyRewards: 'Ainda não há recompensas.',
    loadError: 'Não foi possível carregar os planos do proxy.', saveError: 'Não foi possível salvar a alteração.',
    limitSaved: 'Franquia gratuita atualizada.', promotionSaved: 'Promoção criada.',
    rewardSaved: 'Recompensa concedida.', revokedMessage: 'Promoção revogada.',
  },
}

export function useProxyDataCopy() {
  const { locale } = useLocale()
  return computed(() => locale.value === 'es' || locale.value === 'pt' ? copy[locale.value] : copy.en)
}
