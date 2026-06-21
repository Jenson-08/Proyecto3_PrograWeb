// Preset de tema PrimeVue (basado en Aura) que conserva la identidad visual
// original del catálogo: paleta dorada (--gold) sobre superficies cálidas.
// Solo afecta la apariencia; no contiene lógica de negocio.
import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'

const AuraGold = definePreset(Aura, {
  semantic: {
    // Color primario = dorado de alta perfumería (reemplaza el azul de Aura).
    primary: {
      50: '#fdf9ec',
      100: '#f8eec0',
      200: '#f0dd8d',
      300: '#e6c855',
      400: '#d4af37', // --gold-light
      500: '#b8960c', // --gold
      600: '#9c7f0a',
      700: '#7d6608',
      800: '#5f4e06',
      900: '#423704',
      950: '#2a2302',
    },
    colorScheme: {
      light: {
        // Acentos dorados para foco, resaltados y texto destacado.
        primary: {
          color: '#b8960c',
          contrastColor: '#ffffff',
          hoverColor: '#9c7f0a',
          activeColor: '#7d6608',
        },
        highlight: {
          background: 'rgba(184, 150, 12, 0.12)',
          focusBackground: 'rgba(184, 150, 12, 0.20)',
          color: '#7d6608',
          focusColor: '#5f4e06',
        },
      },
    },
  },
})

export default AuraGold
