export const colors = {
  light: {
    background: '#ffffff',
    text: '#0B1220',
    textSecondary: '#4B5563',
    textOnAccent: '#FFFFFF',
    textMuted: 'rgba(11,18,32,0.6)',

    tabBar: '#ffffff',
    tabBarBorder: '#e5e7eb',
    tabActive: '#16A34A',

    brand: '#16A34A',
    brandSoft: 'rgba(22,163,74,0.12)',
    brandBorder: 'rgba(22,163,74,0.35)',

    card: 'rgba(255,255,255,0.92)',
    cardElevated: 'rgba(243,244,246,0.95)',
    borderStrong: '#d1d5db',
  },
  dark: {
    background: '#0B0F14',
    text: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textOnAccent: '#FFFFFF',
    textMuted: 'rgba(248,250,252,0.65)',

    tabBar: '#111827',
    tabBarBorder: '#334155',
    tabActive: '#4ADE80',

    brand: '#4ADE80',
    brandSoft: 'rgba(74,222,128,0.16)',
    brandBorder: 'rgba(74,222,128,0.4)',

    card: 'rgba(17,24,39,0.9)',
    cardElevated: 'rgba(31,41,55,0.92)',
    borderStrong: '#475569',
  },
};

export function getColors(scheme) {
  return scheme === 'dark' ? colors.dark : colors.light;
}