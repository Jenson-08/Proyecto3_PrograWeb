<template>
  <div>
    <div class="mb-4">
      <p class="section-title mb-1">Buscador</p>
      <h2 class="text-3xl font-normal mb-3">
        <template v-if="q">Resultados para &ldquo;{{ q }}&rdquo;</template>
        <template v-else>Todos los productos</template>
      </h2>

      <form class="flex gap-2" style="max-width: 28rem" @submit.prevent="doSearch">
        <InputText
          v-model="inputQ"
          type="search"
          class="flex-grow-1"
          placeholder="Buscar por nombre o descripción..."
        />
        <Button type="submit" label="Buscar" icon="pi pi-search" />
      </form>
    </div>

    <p v-if="q && !loading" class="text-color-secondary text-sm mb-3">
      {{ paginator?.total }} resultado(s) encontrado(s)
    </p>

    <Message v-if="error" severity="error" :closable="true" class="mb-3" @close="error = ''">
      {{ error }}
    </Message>

    <div v-if="loading" class="flex justify-content-center py-6">
      <ProgressSpinner style="width: 3rem; height: 3rem" strokeWidth="4" />
    </div>

    <template v-else>
      <div class="grid">
        <div
          v-for="producto in productos"
          :key="producto.id"
          class="col-12 sm:col-6 md:col-4 lg:col-3"
        >
          <ProductCard :producto="producto" />
        </div>
        <div v-if="productos.length === 0 && !error" class="col-12 text-center py-5">
          <p class="text-color-secondary">
            No se encontraron resultados para &ldquo;{{ q }}&rdquo;.
          </p>
          <Button as="router-link" to="/" label="Ver catálogo completo" size="small" class="mt-2" />
        </div>
      </div>

      <AppPagination :paginator="paginator" @change="changePage" />
    </template>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
import ProductCard from '../components/ProductCard.vue'
import AppPagination from '../components/AppPagination.vue'

import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'
import Message from 'primevue/message'

const route = useRoute()
const router = useRouter()

const q = ref('')
const inputQ = ref('')
const loading = ref(false)
const productos = ref([])
const paginator = ref(null)
const error = ref('')

async function fetch(page = 1) {
  loading.value = true
  error.value = ''
  try {
    const res = await api.buscar(q.value, page)
    productos.value = res.data.data
    paginator.value = res.data
  } catch (e) {
    productos.value = []
    const status = e.response?.status
    error.value = status
      ? `Error del servidor (${status}). Verificá que el backend esté corriendo en http://localhost:8000.`
      : 'No se pudo conectar con el servidor. Verificá que el backend esté activo.'
  } finally {
    loading.value = false
  }
}

function doSearch() {
  router.push({ name: 'buscar', query: { q: inputQ.value } })
}

function changePage(page) {
  fetch(page)
}

function syncFromRoute() {
  q.value = route.query.q || ''
  inputQ.value = q.value
  fetch()
}

onMounted(syncFromRoute)
watch(() => route.query.q, syncFromRoute)
</script>