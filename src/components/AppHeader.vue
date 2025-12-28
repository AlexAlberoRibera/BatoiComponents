<script setup>
import AppCategorias from './AppCategorias.vue'

defineProps({
  categorias: Array
})

const emit = defineEmits(['seleccionar-categoria'])
</script>

<template>
  <header class="mb-3">
    <AppCategorias
      :categorias="categorias"
      @seleccionar-categoria="emit('seleccionar-categoria', $event)"
    />
  </header>
</template>
