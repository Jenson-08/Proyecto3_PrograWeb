<template>
  <!-- Barra de navegación (PrimeVue Menubar) -->
  <AppNavbar />

  <main class="py-4 flex-grow-1">
    <div class="layout-container">
      <!-- Aviso flash: misma lógica reactiva de antes, ahora con Message de PrimeVue -->
      <Transition name="flash">
        <Message
          v-if="flash.message"
          severity="success"
          :closable="true"
          class="mb-3"
          @close="flash.message = ''"
        >
          {{ flash.message }}
        </Message>
      </Transition>

      <RouterView @flash="showFlash" />
    </div>
  </main>

  <AppFooter />

  <!-- Diálogo de confirmación global usado por DeleteConfirm -->
  <ConfirmDialog />
  <!-- Contenedor de notificaciones (disponible para toda la app) -->
  <Toast position="top-right" />
</template>

<script setup>
import { reactive } from 'vue'
import AppNavbar from './components/AppNavbar.vue'
import AppFooter from './components/AppFooter.vue'

// Componentes PrimeVue
import Message from 'primevue/message'
import ConfirmDialog from 'primevue/confirmdialog'
import Toast from 'primevue/toast'

// --- Lógica original intacta ---
const flash = reactive({ message: '' })

function showFlash(msg) {
  flash.message = msg
  setTimeout(() => {
    flash.message = ''
  }, 4000)
}
</script>

<style>
.flash-enter-active,
.flash-leave-active {
  transition: opacity 0.3s;
}
.flash-enter-from,
.flash-leave-to {
  opacity: 0;
}
</style>
