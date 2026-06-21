<template>
  <!--
    Paginador de PrimeVue. Se mantiene EXACTAMENTE el mismo contrato externo:
      - prop `paginator`: objeto paginador de Laravel (current_page, last_page,
        per_page, total).
      - evento `change`: emite el número de página (base 1), igual que antes,
        para que la lógica de carga del componente padre no cambie.
    Internamente traducimos el evento `page` de PrimeVue (base 0) a base 1.
  -->
  <div v-if="paginator && paginator.last_page > 1" class="flex justify-content-center mt-4">
    <Paginator
      :rows="perPage"
      :totalRecords="paginator.total"
      :first="first"
      @page="onPage"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Paginator from 'primevue/paginator'

const props = defineProps({
  paginator: Object,
})

const emit = defineEmits(['change'])

const perPage = computed(() => props.paginator?.per_page || 1)
const first = computed(() =>
  props.paginator ? (props.paginator.current_page - 1) * perPage.value : 0,
)

function onPage(event) {
  // event.page es base 0 -> el padre espera base 1 (sin cambios en su lógica)
  emit('change', event.page + 1)
}
</script>
