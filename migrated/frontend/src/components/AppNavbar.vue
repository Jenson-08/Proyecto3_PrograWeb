<template>
  <Toolbar class="border-noround px-3">
    <template #start>
      <div class="flex align-items-center gap-2 flex-wrap">
        <RouterLink to="/" class="brand-mark mr-2">✦ PERFUMES CATALOG</RouterLink>

        <Button
          text
          label="Catálogo"
          icon="pi pi-objects-column"
          size="small"
          :class="route.name === 'home' ? 'font-bold' : ''"
          @click="router.push('/')"
        />
        <Button
          text
          label="Administrar"
          icon="pi pi-cog"
          size="small"
          :class="String(route.name ?? '').startsWith('productos') ? 'font-bold' : ''"
          @click="router.push('/productos')"
        />
        <Button
          text
          label="Nuevo"
          icon="pi pi-plus"
          size="small"
          @click="router.push('/productos/nuevo')"
        />
      </div>
    </template>

    <template #end>
      <form class="flex align-items-center gap-2" @submit.prevent="doSearch">
        <IconField iconPosition="left">
          <InputIcon class="pi pi-search" />
          <InputText
            v-model="q"
            type="search"
            placeholder="Buscar fragancias..."
            class="p-inputtext-sm"
            style="min-width: 12rem"
          />
        </IconField>
        <Button type="submit" label="Buscar" size="small" />
      </form>
    </template>
  </Toolbar>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import Toolbar from 'primevue/toolbar'
import InputText from 'primevue/inputtext'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import Button from 'primevue/button'

const route = useRoute()
const router = useRouter()
const q = ref('')

function doSearch() {
  router.push({ name: 'buscar', query: { q: q.value } })
}
</script>