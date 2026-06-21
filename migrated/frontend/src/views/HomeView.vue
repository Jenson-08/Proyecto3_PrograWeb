<template>
  <div>
    <!-- Hero -->
    <div class="py-5 mb-4 text-center" style="border-bottom: 1px solid #e0dbd0">
      <p class="section-title">Bienvenido</p>
      <h1 class="text-4xl font-normal mb-2">Perfumes Catalog</h1>
      <p class="text-color-secondary mb-4" style="letter-spacing: 0.5px">
        Fragancias de alta perfumería ·
        {{ categorias.reduce((s, c) => s + c.productos_count, 0) }} artículos
      </p>
      <div class="flex justify-content-center">
        <!-- form submit para capturar tanto Enter como clic en botón -->
        <form class="flex gap-2" style="width: 100%; max-width: 26rem" @submit.prevent="buscar">
          <InputText
            v-model="q"
            type="search"
            class="flex-grow-1"
            placeholder="Buscar por nombre o descripción..."
          />
          <Button type="submit" label="Buscar" icon="pi pi-search" />
        </form>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex justify-content-center py-6">
      <ProgressSpinner style="width: 3rem; height: 3rem" strokeWidth="4" />
    </div>

    <!-- Categorías -->
    <template v-else>
      <p class="section-title mb-3">Explorar por categoría</p>
      <div class="grid">
        <div
          v-for="categoria in categorias"
          :key="categoria.id"
          class="col-6 sm:col-4 md:col-3"
        >
          <RouterLink
            :to="`/categorias/${categoria.slug}`"
            class="plain-link block p-3 hover-gold surface-card border-1 surface-border h-full"
          >
            <p class="section-title mb-1">{{ categoria.productos_count }} fragancias</p>
            <h3 class="text-base font-bold m-0 text-color">{{ categoria.nombre }}</h3>
          </RouterLink>
        </div>

        <div v-if="categorias.length === 0" class="col-12">
          <p class="text-color-secondary text-center py-5">No hay categorías disponibles.</p>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'

import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'

// --- Lógica original intacta ---
const router = useRouter()
const categorias = ref([])
const loading = ref(true)
const q = ref('')

async function fetchHome() {
  loading.value = true
  try {
    const res = await api.getHome()
    categorias.value = res.data.categorias
  } catch {
    categorias.value = []
  } finally {
    loading.value = false
  }
}

function buscar() {
  router.push({ name: 'buscar', query: { q: q.value } })
}

onMounted(fetchHome)
</script>