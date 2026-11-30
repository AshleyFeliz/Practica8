// Ashley Feliz 2025-0903
const mongoose = require('mongoose')

// La contraseña queda fuera de las consultas salvo que se solicite explícitamente.
const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true, select: false }
})

module.exports = mongoose.model('Usuario', usuarioSchema)
