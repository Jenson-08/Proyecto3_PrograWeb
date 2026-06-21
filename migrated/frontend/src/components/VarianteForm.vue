<template>
  <form @submit.prevent="$emit('submit', form)">
    <Message v-if="errors.length" severity="error" :closable="false" class="mb-3">
      <ul class="m-0 pl-3 text-sm">
        <li v-for="(e, i) in errors" :key="i">{{ e }}</li>
      </ul>
    </Message>

    <div class="formgrid grid">
      <!-- Presentación -->
      <div class="field col-12">
        <label class="section-title mb-2 block">Presentación *</label>
        <Select
          v-model="form.presentacion"
          :options="presentacionOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="— Seleccionar —"
          class="w-full"
          :invalid="!!fieldError('presentacion')"
        />
        <small v-if="fieldError('presentacion')" class="text-red-500">
          {{ fieldError('presentacion') }}
        </small>
      </div>

      <!-- Precio -->
      <div class="field col-12 md:col-6">
        <label class="section-title mb-2 block">Precio (USD) *</label>
        <InputNumber
          v-model="form.precio_usd"
          mode="decimal"
          :minFractionDigits="2"
          :maxFractionDigits="2"
          :min="0"
          prefix="$ "
          class="w-full"
          :invalid="!!fieldError('precio_usd')"
        />
        <small v-if="fieldError('precio_usd')" class="text-red-500">
          {{ fieldError('precio_usd') }}
        </small>
      </div>

      <!-- Stock -->
      <div class="field col-12 md:col-6">
        <label class="section-title mb-2 block">Stock *</label>
        <InputNumber
          v-model="form.stock"
          :min="0"
          class="w-full"
          :invalid="!!fieldError('stock')"
          showButtons
        />
        <small v-if="fieldError('stock')" class="text-red-500">{{ fieldError('stock') }}</small>
      </div>
    </div>

    <div class="flex gap-2 mt-4">
      <Button
        type="submit"
        :label="submitLabel"
        :loading="saving"
        :disabled="saving"
        class="px-5"
      />
      <Button
        as="router-link"
        :to="`/productos/${productoId}`"
        label="Cancelar"
        severity="secondary"
        outlined
      />
    </div>
  </form>
</template>

<script setup>
import { reactive } from 'vue'

import Select from 'primevue/select'
import InputNumber from 'primevue/inputnumber'
import Button from 'primevue/button'
import Message from 'primevue/message'

const props = defineProps({
  initial: { type: Object, default: () => ({}) },
  productoId: { type: [String, Number], required: true },
  errors: { type: Array, default: () => [] },
  fieldErrors: { type: Object, default: () => ({}) },
  saving: Boolean,
  submitLabel: { type: String, default: 'Guardar' },
})

defineEmits(['submit'])

// Opciones de presentación (antes <option> estáticos).
const presentacionOptions = [
  { label: 'EDP 50ml', value: 'EDP 50ml' },
  { label: 'EDP 100ml', value: 'EDP 100ml' },
]

// --- Lógica original (mismas claves del payload). InputNumber maneja números,
// por lo que precio/stock se inicializan numéricos (null = vacío). ---
const form = reactive({
  presentacion: props.initial.presentacion ?? '',
  precio_usd:
    props.initial.precio_usd != null && props.initial.precio_usd !== ''
      ? Number(props.initial.precio_usd)
      : null,
  stock: props.initial.stock != null ? Number(props.initial.stock) : 0,
})

function fieldError(field) {
  return props.fieldErrors?.[field]?.[0] ?? null
}
</script>
