<template>
  <!-- Tarjeta de producto con el componente Card de PrimeVue -->
  <Card class="h-full hover-gold border-1 surface-border overflow-hidden">
    <template #header>
      <RouterLink :to="`/productos/${producto.id}`" class="plain-link block">
        <img
          v-if="producto.imagen_url"
          :src="producto.imagen_url"
          class="product-image"
          :alt="producto.nombre"
          loading="lazy"
        />
        <div v-else class="img-placeholder">✦</div>
      </RouterLink>
    </template>

    <template #content>
      <div class="flex flex-column h-full">
        <Tag
          v-if="producto.edicion_limitada"
          value="Edición Limitada"
          severity="danger"
          class="mb-2 w-fit text-xs"
        />

        <p class="section-title mb-1">{{ producto.categoria?.nombre ?? '' }}</p>

        <h3 class="text-base font-bold mb-1 line-height-2">
          <RouterLink :to="`/productos/${producto.id}`" class="plain-link">
            {{ producto.nombre }}
          </RouterLink>
        </h3>

        <p class="text-sm text-color-secondary mb-3 flex-grow-1">
          {{ truncate(producto.descripcion, 80) }}
        </p>

        <div class="flex justify-content-between align-items-center mt-2">
          <span class="price-tag">{{ producto.precio_desde ?? 'Consultar' }}</span>
          <Tag :value="producto.genero" severity="secondary" class="text-xs" />
        </div>
      </div>
    </template>
  </Card>
</template>

<script setup>
import Card from 'primevue/card'
import Tag from 'primevue/tag'

// --- Lógica original intacta ---
defineProps({
  producto: {
    type: Object,
    required: true,
  },
})

function truncate(str, len) {
  if (!str) return ''
  return str.length > len ? str.slice(0, len) + '…' : str
}
</script>
