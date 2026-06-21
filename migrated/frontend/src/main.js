import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// --- PrimeVue ---
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice'
import ToastService from 'primevue/toastservice'
import AuraGold from './theme'

// Estilos: PrimeIcons + PrimeFlex (utilidades) + estilos propios del catálogo.
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'
import './style.css'

const app = createApp(App)

app.use(router)
app.use(PrimeVue, {
  // Tema dorado personalizado (Aura) que conserva la identidad de marca.
  theme: {
    preset: AuraGold,
    options: {
      darkModeSelector: false, // catálogo siempre en modo claro
      cssLayer: false,
    },
  },
  ripple: true,
})
// Servicios para ConfirmDialog (confirmación de borrado) y Toast/Message.
app.use(ConfirmationService)
app.use(ToastService)

app.mount('#app')
