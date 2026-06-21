<template>
  <div>
    <Breadcrumb :home="home" :model="crumbs" class="mb-3 px-0 surface-ground" />

    <div class="grid justify-content-center">
      <div class="col-12 lg:col-8">
        <p class="section-title mb-1">Editar</p>
        <h2 class="text-3xl font-normal mb-4">{{ producto?.nombre }}</h2>

        <div v-if="loading" class="flex justify-content-center py-6">
          <ProgressSpinner style="width: 3rem; height: 3rem" strokeWidth="4" />
        </div>

        <ProductoForm
          v-else-if="producto"
          :initial="producto"
          :categorias="categorias"
          :colecciones="colecciones"
          :errors="errors"
          :field-errors="fieldErrors"
          :saving="saving"
          submit-label="Guardar Cambios"
          :cancel-to="`/productos/${producto.id}`"
          @submit="actualizar"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../../api'
import ProductoForm from '../../components/ProductoForm.vue'

import Breadcrumb from 'primevue/breadcrumb'
import ProgressSpinner from 'primevue/progressspinner'

// --- Lógica original intacta ---
const route = useRoute()
const router = useRouter()
const emit = defineEmits(['flash'])

const producto = ref(null)
const categorias = ref([])
const colecciones = ref([])
const loading = ref(true)
const saving = ref(false)
const errors = ref([])
const fieldErrors = ref({})

const home = { icon: 'pi pi-home', route: '/' }
const crumbs = computed(() => [
  { label: 'Productos', route: '/productos' },
  { label: producto.value?.nombre ?? '', route: `/productos/${route.params.id}` },
  { label: 'Editar' },
])

async function fetchAll() {
  loading.value = true
  try {
    const [prodRes, formRes] = await Promise.all([
      api.getProducto(route.params.id),
      api.getFormData(),
    ])
    producto.value = prodRes.data
    categorias.value = formRes.data.categorias
    colecciones.value = formRes.data.colecciones
  } finally {
    loading.value = false
  }
}

async function actualizar(data) {
  saving.value = true
  errors.value = []
  fieldErrors.value = {}
  try {
    await api.actualizarProducto(producto.value.id, data)
    emit('flash', 'Producto actualizado correctamente.')
    router.push(`/productos/${producto.value.id}`)
  } catch (e) {
    if (e.response?.status === 422) {
      fieldErrors.value = e.response.data.errors ?? {}
      errors.value = Object.values(fieldErrors.value).flat()
    } else {
      errors.value = ['Error al actualizar el producto.']
    }
  } finally {
    saving.value = false
  }
}

onMounted(fetchAll)
</script>
