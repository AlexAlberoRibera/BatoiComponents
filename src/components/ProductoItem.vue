<script setup>
defineProps({
  producto: Object
})
</script>

<template>
  <div class="col mb-3">
    <div class="card h-100">
      <div class="card-header text-center">
        <img :src="producto.image" class="card-img-top" />
      </div>

      <div class="card-body">
        <h5 class="card-title">{{ producto.name }}</h5>
        <p class="card-text small">{{ producto.description }}</p>
        <p class="card-text small">
          <strong>Stock</strong>: {{ producto.stock }} uds.
        </p>
      </div>

      <div class="card-footer d-flex justify-content-between align-items-center">
        <span class="fw-bold">{{ producto.price }} €</span>
        <div>
          <button class="btn btn-sm btn-primary">
            <span class="material-icons">arrow_upward</span>
          </button>
          <button class="btn btn-sm btn-primary">
            <span class="material-icons">edit</span>
          </button>
          <button class="btn btn-sm btn-primary">
            <span class="material-icons">delete</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
