<script setup>
defineProps({
  categoria: Object
})
</script>

<template>
  <button class="btn btn-outline-primary me-2">
    {{ categoria.name }}
  </button>
</template>
