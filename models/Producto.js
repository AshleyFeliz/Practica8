// Ashley Feliz 2025-0903
const mongoose = require('mongoose')

// Mongoose valida estos campos antes de guardar cada producto.
const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    precio: { type: Number, required: true, min: 0 }
})

module.exports = mongoose.model('Producto', productoSchema)
