import { z } from 'zod'

const planSchema = z.object({
  id: z.int().positive(),
  product_id: z.int().positive(),
  is_active: z.boolean(),
  name: z.string().trim().min(1),
  description: z.string().nullish(),
  features: z.array(z.string()).nullish(),
  monthly_price: z.int().nonnegative(),
  yearly_price: z.int().nonnegative(),
})

const catalogSchema = z.object({
  product_id: z.int().positive(),
  product_slug: z.literal('midorivpn'),
  plans: z.array(z.unknown()),
})

export type VpnPlan = z.infer<typeof planSchema>

export async function fetchVpnPlans(): Promise<VpnPlan[]> {
  const response = await fetch('/catalog/midorivpn/plans', {
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    signal: AbortSignal.timeout(10000),
  })
  if (!response.ok) throw new Error(`Payments returned HTTP ${response.status}`)

  const catalog = catalogSchema.parse(await response.json())
  return catalog.plans.flatMap((entry) => {
    const plan = planSchema.safeParse(entry)
    if (!plan.success || !plan.data.is_active || plan.data.product_id !== catalog.product_id) {
      return []
    }
    return [plan.data]
  })
}
