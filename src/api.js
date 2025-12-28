const SERVER = "http://localhost:3000"
const CATEGORIAS = "/categories"
const PRODUCTOS = "/products"

async function getDBCategories() {
    const response = await fetch(`${SERVER}${CATEGORIAS}`)
    if (!response.ok) {
        throw `Error ${response.status} de la BBDD: ${response.statusText}`
    }
    return await response.json()
}

async function getDBProducts() {
    const response = await fetch(`${SERVER}${PRODUCTOS}`)
    if (!response.ok) {
        throw `Error ${response.status} de la BBDD: ${response.statusText}`
    }
    return await response.json()
}

async function getDBProductsByCategorie(idCategoria) {
    const response = await fetch(`${SERVER}${PRODUCTOS}?category=${idCategoria}`)
    if (!response.ok) {
        throw `Error ${response.status} de la BBDD: ${response.statusText}`
    }
    return await response.json()
}

async function removeDBOCProducto(productoId) {
    const response = await fetch(`${SERVER}${PRODUCTOS}/${productoId}`, {
        method: 'DELETE'
    })
    if (!response.ok) {
        throw `Error ${response.status} de la BBDD: ${response.statusText}`
    }
    return await response.json()
}

async function updateDBProducto(id, updateProducto) {
    const response = await fetch(`${SERVER}${PRODUCTOS}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateProducto)
    })

    if (!response.ok) {
        const errorText = await response.text()
        throw `Error ${response.status} al actualizar producto: ${errorText}`
    }

    return await response.json()
}

export {
    getDBCategories,
    getDBProducts,
    getDBProductsByCategorie,
    removeDBOCProducto,
    updateDBProducto
}
