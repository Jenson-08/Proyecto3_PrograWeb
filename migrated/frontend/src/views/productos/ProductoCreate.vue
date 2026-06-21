<template>
  <div>
    <Breadcrumb :home="home" :model="crumbs" class="mb-3 px-0 surface-ground" />

    <div class="grid justify-content-center">
      <div class="col-12 lg:col-8">
        <p class="section-title mb-1">Catálogo</p>
        <h2 class="text-3xl font-normal mb-4">Nuevo Producto</h2>

        <div v-if="loadingForm" class="flex justify-content-center py-6">
          <ProgressSpinner style="width: 3rem; height: 3rem" strokeWidth="4" />
        </div>

        <ProductoForm
          v-else
          :categorias="categorias"
          :colecciones="colecciones"
          :errors="errors"
          :field-errors="fieldErrors"
          :saving="saving"
          submit-label="Crear Producto"
          cancel-to="/productos"
          @submit="crear"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../../api'
import ProductoForm from '../../components/ProductoForm.vue'

import Breadcrumb from 'primevue/breadcrumb'
import ProgressSpinner from 'primevue/progressspinner'

// --- Lógica original intacta ---
const router = useRouter()
const emit = defineEmits(['flash'])

const home = { icon: 'pi pi-home', route: '/' }
const crumbs = [{ label: 'Productos', route: '/productos' }, { label: 'Nuevo' }]

const categorias = ref([])
const colecciones = ref([])
const loadingForm = ref(true)
const saving = ref(false)
const errors = ref([])
const fieldErrors = ref({})

async function fetchFormData() {
  loadingForm.value = true
  try {
    const res = await api.getFormData()
    categorias.value = res.data.categorias
    colecciones.value = res.data.colecciones
  } finally {
    loadingForm.value = false
  }
}

async function crear(data) {
  saving.value = true
  errors.value = []
  fieldErrors.value = {}
  try {
    const res = await api.crearProducto(data)
    emit('flash', 'Producto creado correctamente. Ahora agrega sus variantes.')
    router.push(`/productos/${res.data.id}`)
  } catch (e) {
    if (e.response?.status === 422) {
      fieldErrors.value = e.response.data.errors ?? {}
      errors.value = Object.values(fieldErrors.value).flat()
    } else {
      errors.value = ['Error al crear el producto.']
    }
  } finally {
    saving.value = false
  }
}

onMounted(fetchFormData)
</script>
