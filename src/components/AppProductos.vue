<script setup>
import ProductoItem from './ProductoItem.vue'

defineProps({
  productos: Array
})
</script>

<template>
  <div class="row cards-row row-cols-1 row-cols-sm-3 row-cols-md-3 row-cols-lg-4">
    <ProductoItem
      v-for="producto in productos"
      :key="producto.id"
      :producto="producto"
    />
  </div>
</template>
