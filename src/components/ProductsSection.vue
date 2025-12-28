<script setup>
</script>

<template>
  <div class="col-md-9">
    <div id="products" class="row cards-row row-cols-1 row-cols-sm-3 row-cols-md-3 row-cols-lg-4">
      <!-- sección principal: cards -->
      <div class="col mb-3">
        <div class="card h-100">
          <div class="card-header text-center">
            <img src="" class="card-img-top" alt="product_name" />
          </div>

          <div class="card-body">
            <h5 class="card-title">product_name</h5>
            <p class="card-text small">product_description</p>
            <p class="card-text small">
              <strong>Stock</strong>: product_stock uds.
            </p>
          </div>

          <div class="card-footer d-flex justify-content-between align-items-center">
            <span class="fw-bold">product_price €</span>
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
      <!-- Quita el código anterior y genéralo en Javascript -->
    </div>
  </div>
</template>
