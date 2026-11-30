// Ashley Feliz 2025-0903
const express = require('express')
const verificarToken = require('../middlewares/auth')
const {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

const router = express.Router()

// Las lecturas son públicas; las operaciones que modifican datos requieren JWT.
router.get('/', listarProductos)
router.get('/:id', obtenerProducto)
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router
