// Toggle between 'PartnerA' (blue) and 'PartnerB' (green)
export const ACTIVE_PARTNER = 'PartnerB' as const;

export const PARTNER_INFO = {
  PartnerA: {
    name: 'Partner A',
    theme: 'Blue',
    primary: '#2563eb',
    secondary: '#64748b',
    accent: '#f1f5f9'
  },
  PartnerB: {
    name: 'Partner B',
    theme: 'Green',
    primary: '#16a34a',
    secondary: '#737373',
    accent: '#f5f5f5'
  }
} as const;
