<script setup>
import CategoriaItem from './CategoriaItem.vue'

defineProps({
  categorias: Array
})

const emit = defineEmits(['seleccionar-categoria'])
</script>

<template>
  <nav>
    <CategoriaItem
      v-for="categoria in categorias"
      :key="categoria.id"
      :categoria="categoria"
      @click="emit('seleccionar-categoria', categoria.id)"
    />
  </nav>
</template>
