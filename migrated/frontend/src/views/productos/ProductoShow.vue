<template>
  <div>
    <Breadcrumb :home="home" :model="crumbs" class="mb-3 px-0 surface-ground" />

    <div v-if="loading" class="flex justify-content-center py-6">
      <ProgressSpinner style="width: 3rem; height: 3rem" strokeWidth="4" />
    </div>

    <div v-else-if="producto" class="grid">
      <!-- Imagen -->
      <div class="col-12 md:col-5">
        <img
          v-if="producto.imagen_url"
          :src="producto.imagen_url"
          class="detail-image"
          :alt="producto.nombre"
        />
        <div v-else class="img-placeholder" style="height: 420px; font-size: 4rem">✦</div>
      </div>

      <!-- Info -->
      <div class="col-12 md:col-7">
        <Tag
          v-if="producto.edicion_limitada"
          value="Edición Limitada"
          severity="danger"
          class="mb-2"
        />

        <p class="section-title mb-1">
          {{ producto.categoria?.nombre }} &bull; {{ producto.coleccion?.nombre }}
        </p>
        <h1 class="font-normal mb-1" style="font-size: 1.8rem">{{ producto.nombre }}</h1>
        <p class="text-color-secondary text-sm mb-3">
          SKU: {{ producto.sku }} &bull; {{ capitalize(producto.genero) }}
        </p>

        <p v-if="producto.descripcion" class="mb-3" style="font-size: 0.95rem; line-height: 1.7">
          {{ producto.descripcion }}
        </p>

        <div v-if="producto.notas_olfativas" class="mb-3">
          <p class="section-title mb-1">Notas olfativas</p>
          <p class="m-0" style="font-size: 0.9rem">{{ producto.notas_olfativas }}</p>
        </div>

        <div v-if="producto.perfil_olfativo" class="mb-4">
          <p class="section-title mb-1">Perfil olfativo</p>
          <Tag :value="producto.perfil_olfativo.replace(/_/g, ' ')" severity="secondary" />
        </div>

        <!-- Variantes -->
        <div class="mb-4">
          <p class="section-title mb-2">Presentaciones disponibles</p>

          <div
            v-for="variante in producto.variantes"
            :key="variante.id"
            class="flex align-items-center justify-content-between p-3 mb-2 surface-card border-1 surface-border flex-wrap gap-2"
          >
            <div>
              <span class="font-bold" style="font-size: 0.95rem">{{ variante.presentacion }}</span>
              <span class="text-color-secondary text-sm ml-2">Stock: {{ variante.stock }}</span>
            </div>
            <div class="flex align-items-center gap-2">
              <span class="price-tag">${{ formatPrice(variante.precio_usd) }}</span>
              <Button
                as="router-link"
                :to="`/productos/${producto.id}/variantes/${variante.id}/editar`"
                label="Editar"
                icon="pi pi-pencil"
                severity="secondary"
                outlined
                size="small"
              />
              <DeleteConfirm
                :uid="`var${variante.id}`"
                :label="variante.presentacion"
                @confirm="eliminarVariante(variante)"
              />
            </div>
          </div>

          <p v-if="!producto.variantes?.length" class="text-color-secondary text-sm">
            Sin variantes.
            <RouterLink :to="`/productos/${producto.id}/variantes/nueva`" class="plain-link text-primary">
              Agrega la primera.
            </RouterLink>
          </p>
        </div>

        <div class="flex gap-2 flex-wrap">
          <Button
            as="router-link"
            :to="`/productos/${producto.id}/variantes/nueva`"
            label="Agregar variante"
            icon="pi pi-plus"
            size="small"
            class="px-4"
          />
          <Button
            as="router-link"
            :to="`/productos/${producto.id}/editar`"
            label="Editar producto"
            severity="secondary"
            outlined
            size="small"
            class="px-4"
          />
          <Button
            as="router-link"
            to="/"
            label="← Catálogo"
            text
            severity="secondary"
            size="small"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../../api'
import DeleteConfirm from '../../components/DeleteConfirm.vue'

import Breadcrumb from 'primevue/breadcrumb'
import Tag from 'primevue/tag'
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'

// --- Lógica original intacta ---
const route = useRoute()
const emit = defineEmits(['flash'])

const loading = ref(true)
const producto = ref(null)

// Migas de pan (presentación), reflejan la jerarquía inicio › categoría › producto.
const home = { icon: 'pi pi-home', route: '/' }
const crumbs = computed(() => {
  const items = []
  if (producto.value?.categoria) {
    items.push({
      label: producto.value.categoria.nombre,
      route: `/categorias/${producto.value.categoria.slug}`,
    })
  }
  items.push({ label: producto.value?.nombre ?? '' })
  return items
})

async function fetchProducto() {
  loading.value = true
  try {
    const res = await api.getProducto(route.params.id)
    producto.value = res.data
  } catch {
    producto.value = null
  } finally {
    loading.value = false
  }
}

async function eliminarVariante(variante) {
  try {
    await api.eliminarVariante(producto.value.id, variante.id)
    emit('flash', 'Variante eliminada.')
    fetchProducto()
  } catch {
    emit('flash', 'Error al eliminar la variante.')
  }
}

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : ''
}

function formatPrice(n) {
  return Number(n).toFixed(2)
}

onMounted(fetchProducto)
</script>
