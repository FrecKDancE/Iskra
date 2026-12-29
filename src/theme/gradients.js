export const GRADIENTS = {
  light: ['#ffffff', '#f3f4f6', '#ffffff'],
  dark: ['#0B0F14', '#111827', '#0B0F14'],
};

export function getGradient(scheme) {
  return scheme === 'dark' ? GRADIENTS.dark : GRADIENTS.light;
}