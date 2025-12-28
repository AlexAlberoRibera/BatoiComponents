<script setup>
import { ref, onMounted } from 'vue'

import {
  getDBCategories,
  getDBProducts,
  getDBProductsByCategorie
} from './api'

import AppHeader from './components/AppHeader.vue'
import AppProductos from './components/AppProductos.vue'
import ProductoForm from './components/ProductoForm.vue'
import AppFooter from './components/AppFooter.vue'

const categorias = ref([])
const productos = ref([])

onMounted(async () => {
  try {
    categorias.value = await getDBCategories()
    productos.value = await getDBProducts()
  } catch (error) {
    console.error(error)
  }
})

async function seleccionarCategoria(idCategoria) {
  try {
    if (!idCategoria) {
      productos.value = await getDBProducts()
    } else {
      productos.value = await getDBProductsByCategorie(idCategoria)
    }
  } catch (error) {
    console.error(error)
  }
}
</script>

<template>
  <div class="container-fluid py-3">

    <!-- HEADER -->
    <AppHeader
      :categorias="categorias"
      @seleccionar-categoria="seleccionarCategoria"
    />

    <!-- MAIN -->
    <main>
      <div class="row">

        <!-- PRODUCTOS -->
        <div class="col-md-9">
          <AppProductos :productos="productos" />
        </div>

        <!-- FORMULARIO -->
        <div class="col-md-3">
          <ProductoForm />
        </div>

      </div>
    </main>

    <!-- FOOTER -->
    <AppFooter />

  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');
</style>
