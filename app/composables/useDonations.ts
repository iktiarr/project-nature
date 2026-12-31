import {
  initialCampaigns,
  initialRecentSupporters,
  type DonationCampaign,
} from '~/data/site'

export interface SupporterEntry {
  name: string
  amount: number
  campaign: string
  time: string
  note: string
}

export function useDonations() {
  const campaigns = useState<DonationCampaign[]>('donation-campaigns', () =>
    initialCampaigns.map(c => ({ ...c })),
  )

  const recentSupporters = useState<SupporterEntry[]>('recent-supporters', () =>
    initialRecentSupporters.map(s => ({ ...s })),
  )

  const addDonation = (slug: string, amount: number, donorName = 'Anonymous Guardian') => {
    const target = campaigns.value.find(c => c.slug === slug)
    if (!target || amount <= 0) return null
    target.raised += Math.round(amount)
    target.supporters += 1
    recentSupporters.value.unshift({
      name: donorName.trim() || 'Anonymous Guardian',
      amount: Math.round(amount),
      campaign: slug,
      time: 'Just now',
      note: 'Thank you for standing with nature!',
    })
    return target
  }

  const getCampaignBySlug = (slug: string) =>
    computed(() => campaigns.value.find(c => c.slug === slug) || campaigns.value[0])

  const getSupportersBySlug = (slug: string) =>
    computed(() => {
      const exact = recentSupporters.value.filter(s => s.campaign === slug)
      return (exact.length ? exact : recentSupporters.value).slice(0, 4)
    })

  return {
    campaigns,
    recentSupporters,
    addDonation,
    getCampaignBySlug,
    getSupportersBySlug,
  }
}

export function formatCurrency(value: number) {
  return '$' + Math.round(value).toLocaleString('en-US')
}

export function formatNumber(value: number) {
  return value.toLocaleString('en-US')
}

export function getProgressPercent(raised: number, goal: number) {
  if (!goal) return 0
  return Math.min(100, Math.max(4, Math.round((raised / goal) * 100)))
}
