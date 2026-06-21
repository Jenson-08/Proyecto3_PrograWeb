<template>
  <div>
    <Breadcrumb :home="home" :model="crumbs" class="mb-3 px-0 surface-ground" />

    <div class="grid justify-content-center">
      <div class="col-12 md:col-6">
        <p class="section-title mb-1">{{ producto?.nombre }}</p>
        <h2 class="text-3xl font-normal mb-4">
          Editar Variante · {{ variante?.presentacion }}
        </h2>

        <div v-if="loading" class="flex justify-content-center py-6">
          <ProgressSpinner style="width: 3rem; height: 3rem" strokeWidth="4" />
        </div>

        <VarianteForm
          v-else-if="variante"
          :initial="variante"
          :producto-id="productoId"
          :errors="errors"
          :field-errors="fieldErrors"
          :saving="saving"
          submit-label="Guardar Cambios"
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
import VarianteForm from '../../components/VarianteForm.vue'

import Breadcrumb from 'primevue/breadcrumb'
import ProgressSpinner from 'primevue/progressspinner'

// --- Lógica original intacta ---
const route = useRoute()
const router = useRouter()
const emit = defineEmits(['flash'])

const productoId = computed(() => route.params.productoId)
const varianteId = computed(() => route.params.varianteId)

const producto = ref(null)
const variante = ref(null)
const loading = ref(true)
const saving = ref(false)
const errors = ref([])
const fieldErrors = ref({})

const home = { icon: 'pi pi-home', route: '/' }
const crumbs = computed(() => [
  { label: 'Productos', route: '/productos' },
  { label: producto.value?.nombre ?? '', route: `/productos/${productoId.value}` },
  { label: 'Editar Variante' },
])

async function fetchData() {
  loading.value = true
  try {
    const [prodRes, varRes] = await Promise.all([
      api.getProducto(productoId.value),
      api.getVariantes(productoId.value),
    ])
    producto.value = prodRes.data
    variante.value = varRes.data.find((v) => String(v.id) === String(varianteId.value)) ?? null
  } finally {
    loading.value = false
  }
}

async function actualizar(data) {
  saving.value = true
  errors.value = []
  fieldErrors.value = {}
  try {
    await api.actualizarVariante(productoId.value, varianteId.value, data)
    emit('flash', 'Variante actualizada correctamente.')
    router.push(`/productos/${productoId.value}`)
  } catch (e) {
    if (e.response?.status === 422) {
      fieldErrors.value = e.response.data.errors ?? {}
      errors.value = Object.values(fieldErrors.value).flat()
    } else {
      errors.value = ['Error al actualizar la variante.']
    }
  } finally {
    saving.value = false
  }
}

onMounted(fetchData)
</script>
