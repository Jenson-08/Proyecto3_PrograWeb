<template>
  <!--
    Botón "Eliminar" que abre un diálogo de confirmación nativo de PrimeVue
    (ConfirmDialog, montado una sola vez en App.vue mediante ConfirmationService).
    Contrato externo idéntico al original:
      - props: label, uid
      - evento: confirm  (se emite al aceptar)
  -->
  <Button
    label="Eliminar"
    severity="danger"
    outlined
    size="small"
    icon="pi pi-trash"
    @click="askDelete"
  />
</template>

<script setup>
import { useConfirm } from 'primevue/useconfirm'
import Button from 'primevue/button'

const props = defineProps({
  label: String,
  uid: { type: [String, Number], required: true },
})

const emit = defineEmits(['confirm'])

const confirm = useConfirm()

function askDelete() {
  confirm.require({
    // uid se conserva por compatibilidad con el contrato original del componente.
    header: 'Confirmar eliminación',
    message: `¿Eliminar "${props.label}"? Esta acción no se puede deshacer.`,
    icon: 'pi pi-exclamation-triangle',
    rejectLabel: 'Cancelar',
    rejectProps: { label: 'Cancelar', severity: 'secondary', outlined: true, size: 'small' },
    acceptLabel: 'Eliminar',
    acceptProps: { label: 'Eliminar', severity: 'danger', size: 'small' },
    accept: () => emit('confirm'),
  })
}
</script>
