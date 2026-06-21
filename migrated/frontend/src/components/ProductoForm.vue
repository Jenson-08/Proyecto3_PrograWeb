<template>
  <form @submit.prevent="$emit('submit', form)">
    <!-- Resumen de errores de validación -->
    <Message v-if="errors.length" severity="error" :closable="false" class="mb-3">
      <ul class="m-0 pl-3 text-sm">
        <li v-for="(e, i) in errors" :key="i">{{ e }}</li>
      </ul>
    </Message>

    <!-- Distribución responsiva con la grilla de formularios de PrimeFlex -->
    <div class="formgrid grid">
      <!-- Nombre -->
      <div class="field col-12 md:col-8">
        <label class="section-title mb-2 block">Nombre *</label>
        <InputText
          v-model="form.nombre"
          class="w-full"
          :invalid="!!fieldError('nombre')"
          required
        />
        <small v-if="fieldError('nombre')" class="text-red-500">{{ fieldError('nombre') }}</small>
      </div>

      <!-- SKU -->
      <div class="field col-12 md:col-4">
        <label class="section-title mb-2 block">SKU *</label>
        <InputText
          v-model="form.sku"
          class="w-full"
          :invalid="!!fieldError('sku')"
          required
        />
        <small v-if="fieldError('sku')" class="text-red-500">{{ fieldError('sku') }}</small>
      </div>

      <!-- Categoría -->
      <div class="field col-12 md:col-6">
        <label class="section-title mb-2 block">Categoría *</label>
        <Select
          v-model="form.categoria_id"
          :options="categorias"
          optionLabel="nombre"
          optionValue="id"
          placeholder="— Seleccionar —"
          class="w-full"
          :invalid="!!fieldError('categoria_id')"
        />
        <small v-if="fieldError('categoria_id')" class="text-red-500">
          {{ fieldError('categoria_id') }}
        </small>
      </div>

      <!-- Colección -->
      <div class="field col-12 md:col-6">
        <label class="section-title mb-2 block">Colección *</label>
        <Select
          v-model="form.coleccion_id"
          :options="colecciones"
          optionLabel="nombre"
          optionValue="id"
          placeholder="— Seleccionar —"
          class="w-full"
          :invalid="!!fieldError('coleccion_id')"
        />
        <small v-if="fieldError('coleccion_id')" class="text-red-500">
          {{ fieldError('coleccion_id') }}
        </small>
      </div>

      <!-- Descripción -->
      <div class="field col-12">
        <label class="section-title mb-2 block">Descripción</label>
        <Textarea v-model="form.descripcion" rows="3" class="w-full" autoResize />
      </div>

      <!-- Notas olfativas -->
      <div class="field col-12 md:col-8">
        <label class="section-title mb-2 block">Notas Olfativas</label>
        <InputText
          v-model="form.notas_olfativas"
          class="w-full"
          placeholder="Rosa, Jazmín, Sándalo..."
        />
      </div>

      <!-- Perfil olfativo -->
      <div class="field col-12 md:col-4">
        <label class="section-title mb-2 block">Perfil Olfativo</label>
        <Select
          v-model="form.perfil_olfativo"
          :options="perfilOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="— Ninguno —"
          class="w-full"
          showClear
        />
      </div>

      <!-- Género -->
      <div class="field col-12 md:col-4">
        <label class="section-title mb-2 block">Género *</label>
        <Select
          v-model="form.genero"
          :options="generoOptions"
          optionLabel="label"
          optionValue="value"
          class="w-full"
        />
      </div>

      <!-- Imagen URL -->
      <div class="field col-12 md:col-8">
        <label class="section-title mb-2 block">URL de Imagen</label>
        <InputText
          v-model="form.imagen_url"
          type="url"
          class="w-full"
          :invalid="!!fieldError('imagen_url')"
        />
        <small v-if="fieldError('imagen_url')" class="text-red-500">
          {{ fieldError('imagen_url') }}
        </small>
      </div>

      <!-- Checkboxes -->
      <div class="field col-12 flex gap-5 mt-2">
        <div class="flex align-items-center gap-2">
          <Checkbox v-model="form.edicion_limitada" binary inputId="edicion_limitada" />
          <label for="edicion_limitada" class="text-sm cursor-pointer">Edición Limitada</label>
        </div>
        <div class="flex align-items-center gap-2">
          <Checkbox v-model="form.activo" binary inputId="activo" />
          <label for="activo" class="text-sm cursor-pointer">Activo</label>
        </div>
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
      <Button as="router-link" :to="cancelTo" label="Cancelar" severity="secondary" outlined />
    </div>
  </form>
</template>

<script setup>
import { reactive, computed } from 'vue'

import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import Checkbox from 'primevue/checkbox'
import Button from 'primevue/button'
import Message from 'primevue/message'

const props = defineProps({
  initial: { type: Object, default: () => ({}) },
  categorias: { type: Array, default: () => [] },
  colecciones: { type: Array, default: () => [] },
  errors: { type: Array, default: () => [] },
  fieldErrors: { type: Object, default: () => ({}) },
  saving: Boolean,
  submitLabel: { type: String, default: 'Guardar' },
  cancelTo: { type: String, default: '/productos' },
})

defineEmits(['submit'])

// --- Lógica original intacta ---
const perfiles = [
  'floral_aldhehido', 'fresco_especiado', 'acustico_floral', 'gourmand_floral',
  'amaderado_especiado', 'amaderado_oriental', 'fougere_floral', 'citrico',
  'chypre_frutal', 'amaderado_mineral', 'oriental_floral', 'floral_fresco',
  'fresco_oriental', 'amaderado_floral', 'floral_frutal', 'fougere_clasico',
  'gourmand_oriental', 'floral_clasico', 'oriental_especiado', 'amaderado_terroso',
  'floral_especiado', 'oriental_resinoso', 'acustico_fresco', 'floral_polvoroso',
  'acustico_amaderado',
]

// Opciones derivadas para los Select de PrimeVue (no cambia el valor enviado).
const perfilOptions = computed(() =>
  perfiles.map((p) => ({ label: p.replace(/_/g, ' '), value: p })),
)
const generoOptions = [
  { label: 'Femenino', value: 'femenino' },
  { label: 'Masculino', value: 'masculino' },
  { label: 'Unisex', value: 'unisex' },
]

const form = reactive({
  nombre: props.initial.nombre ?? '',
  sku: props.initial.sku ?? '',
  categoria_id: props.initial.categoria_id ?? '',
  coleccion_id: props.initial.coleccion_id ?? '',
  descripcion: props.initial.descripcion ?? '',
  notas_olfativas: props.initial.notas_olfativas ?? '',
  perfil_olfativo: props.initial.perfil_olfativo ?? '',
  genero: props.initial.genero ?? 'unisex',
  imagen_url: props.initial.imagen_url ?? '',
  edicion_limitada: props.initial.edicion_limitada ?? false,
  activo: props.initial.activo !== undefined ? props.initial.activo : true,
})

function fieldError(field) {
  return props.fieldErrors?.[field]?.[0] ?? null
}
</script>
