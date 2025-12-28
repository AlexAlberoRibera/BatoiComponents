<template>
  <div class="card p-3">
    <h5 class="mb-3">Editar producto</h5>

    <form>
      <input class="form-control mb-1" placeholder="Id" disabled>
      <input class="form-control mb-1" placeholder="Imagen (URL)">
      <select class="form-control mb-1">
        <option>- Selecciona Categoría -</option>
      </select>
      <input class="form-control mb-1" placeholder="Nombre">
      <textarea class="form-control mb-1" placeholder="Descripción"></textarea>
      <input type="number" class="form-control mb-1" placeholder="Stock">
      <input type="number" class="form-control mb-1" placeholder="Precio">
      <div class="form-check mb-3">
        <input type="checkbox" class="form-check-input" id="prod-offer">
        <label class="form-check-label" for="prod-offer">En oferta</label>
      </div>
      <button class="btn btn-primary w-100">Cambiar</button>
    </form>
  </div>
</template>
