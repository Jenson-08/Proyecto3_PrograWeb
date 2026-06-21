<template>
  <div>
    <div class="flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <p class="section-title mb-1">Panel</p>
        <h2 class="text-3xl font-normal m-0">Administrar Productos</h2>
      </div>
      <Button
        as="router-link"
        to="/productos/nuevo"
        label="Nuevo Producto"
        icon="pi pi-plus"
        size="small"
      />
    </div>

    <!--
      DataTable de PrimeVue. La paginación sigue siendo del lado servidor:
      el DataTable solo renderiza la página actual recibida del API y
      AppPagination (debajo) dispara fetchPage(). El estado de carga usa la
      máscara nativa de DataTable (:loading).
    -->
    <DataTable
      :value="productos"
      :loading="loading"
      stripedRows
      responsiveLayout="scroll"
      class="surface-card border-1 surface-border"
    >
      <Column header="Producto">
        <template #body="{ data }">
          <div class="flex align-items-center gap-2">
            <img
              v-if="data.imagen_url"
              :src="data.imagen_url"
              style="width: 40px; height: 40px; object-fit: contain"
              alt=""
            />
            <RouterLink :to="`/productos/${data.id}`" class="plain-link font-bold text-color">
              {{ data.nombre }}
            </RouterLink>
            <Tag v-if="data.edicion_limitada" value="Ltd." severity="danger" class="text-xs" />
          </div>
        </template>
      </Column>

      <Column field="sku" header="SKU">
        <template #body="{ data }">
          <span class="text-color-secondary">{{ data.sku }}</span>
        </template>
      </Column>

      <Column header="Categoría">
        <template #body="{ data }">{{ data.categoria?.nombre ?? '—' }}</template>
      </Column>

      <Column header="Colección">
        <template #body="{ data }">{{ data.coleccion?.nombre ?? '—' }}</template>
      </Column>

      <Column header="Género">
        <template #body="{ data }">{{ capitalize(data.genero) }}</template>
      </Column>

      <Column header="Variantes" bodyClass="text-center" headerClass="justify-content-center">
        <template #body="{ data }">{{ data.variantes?.length ?? 0 }}</template>
      </Column>

      <Column header="Estado" bodyClass="text-center" headerClass="justify-content-center">
        <template #body="{ data }">
          <Tag
            :value="data.activo ? 'Activo' : 'Inactivo'"
            :severity="data.activo ? 'success' : 'secondary'"
          />
        </template>
      </Column>

      <Column header="" bodyClass="text-right">
        <template #body="{ data }">
          <div class="flex gap-1 justify-content-end">
            <Button
              as="router-link"
              :to="`/productos/${data.id}/editar`"
              label="Editar"
              icon="pi pi-pencil"
              severity="secondary"
              outlined
              size="small"
            />
            <DeleteConfirm
              :uid="`prod${data.id}`"
              :label="data.nombre"
              @confirm="eliminar(data)"
            />
          </div>
        </template>
      </Column>

      <template #empty>
        <div class="text-center py-5 text-color-secondary">
          No hay productos.
          <RouterLink to="/productos/nuevo" class="plain-link text-primary">
            Crea el primero.
          </RouterLink>
        </div>
      </template>
    </DataTable>

    <AppPagination :paginator="paginator" @change="fetchPage" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../api'
import AppPagination from '../../components/AppPagination.vue'
import DeleteConfirm from '../../components/DeleteConfirm.vue'

import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import Button from 'primevue/button'

// --- Lógica original intacta ---
const emit = defineEmits(['flash'])

const loading = ref(true)
const productos = ref([])
const paginator = ref(null)

async function fetchPage(page = 1) {
  loading.value = true
  try {
    const res = await api.getProductos(page)
    productos.value = res.data.data
    paginator.value = res.data
  } catch {
    productos.value = []
  } finally {
    loading.value = false
  }
}

async function eliminar(producto) {
  try {
    await api.eliminarProducto(producto.id)
    emit('flash', 'Producto eliminado correctamente.')
    fetchPage()
  } catch {
    emit('flash', 'Error al eliminar el producto.')
  }
}

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : ''
}

onMounted(() => fetchPage())
</script>
