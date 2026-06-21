<template>
  <div>
    <!-- Migas de pan con el componente Breadcrumb de PrimeVue -->
    <Breadcrumb :home="home" :model="crumbs" class="mb-3 px-0 surface-ground" />

    <div v-if="loading" class="flex justify-content-center py-6">
      <ProgressSpinner style="width: 3rem; height: 3rem" strokeWidth="4" />
    </div>

    <template v-else>
      <div class="flex justify-content-between align-items-end mb-4 flex-wrap gap-2">
        <div>
          <p class="section-title mb-1">Categoría</p>
          <h2 class="text-3xl font-normal m-0">{{ categoria?.nombre }}</h2>
        </div>
        <span class="text-color-secondary text-sm">{{ paginator?.total }} producto(s)</span>
      </div>

      <div class="grid">
        <div
          v-for="producto in productos"
          :key="producto.id"
          class="col-12 sm:col-6 md:col-4 lg:col-3"
        >
          <ProductCard :producto="producto" />
        </div>
        <div v-if="productos.length === 0" class="col-12 text-center py-5 text-color-secondary">
          No hay productos en esta categoría.
        </div>
      </div>

      <AppPagination :paginator="paginator" @change="changePage" />
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api'
import ProductCard from '../components/ProductCard.vue'
import AppPagination from '../components/AppPagination.vue'

import Breadcrumb from 'primevue/breadcrumb'
import ProgressSpinner from 'primevue/progressspinner'

// --- Lógica original intacta ---
const route = useRoute()
const loading = ref(true)
const categoria = ref(null)
const productos = ref([])
const paginator = ref(null)

// Migas de pan (presentación). El "home" navega al inicio vía router.
const home = { icon: 'pi pi-home', route: '/' }
const crumbs = computed(() => [{ label: categoria.value?.nombre ?? '' }])

async function fetch(page = 1) {
  loading.value = true
  try {
    const res = await api.getCategoria(route.params.slug)
    categoria.value = res.data.categoria
    paginator.value = res.data.productos
    productos.value = res.data.productos.data
  } catch {
    productos.value = []
  } finally {
    loading.value = false
  }
}

function changePage(page) {
  fetch(page)
}

onMounted(() => fetch())
watch(() => route.params.slug, () => fetch())
</script>
