// Ashley Feliz 2025-0903
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// Limita las respuestas a los datos públicos de la cuenta.
const datosPublicosUsuario = (usuario) => ({
    _id: usuario._id,
    nombre: usuario.nombre,
    email: usuario.email
})

const registrar = async (req, res) => {
    const { nombre, email, password } = req.body || {}
    if (
        typeof nombre !== 'string' || nombre.trim() === '' ||
        typeof email !== 'string' || email.trim() === '' ||
        typeof password !== 'string' || password.trim() === ''
    ) {
        return res.status(400).json({ mensaje: 'Nombre, email y password son obligatorios' })
    }

    const emailNormalizado = email.trim().toLowerCase()

    try {
        const usuarioExistente = await Usuario.findOne({ email: emailNormalizado })
        if (usuarioExistente) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }

        // Solo se persiste el hash, nunca la contraseña original.
        const passwordEncriptada = await bcrypt.hash(password, 10)
        const usuario = await Usuario.create({
            nombre: nombre.trim(),
            email: emailNormalizado,
            password: passwordEncriptada
        })

        return res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: datosPublicosUsuario(usuario)
        })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: 'Los datos del usuario no son válidos' })
        }

        console.error('Error al registrar usuario:', error.message)
        return res.status(500).json({ mensaje: 'Error al registrar el usuario' })
    }
}

const login = async (req, res) => {
    const { email, password } = req.body || {}
    if (
        typeof email !== 'string' || email.trim() === '' ||
        typeof password !== 'string' || password.trim() === ''
    ) {
        return res.status(400).json({ mensaje: 'Email y password son obligatorios' })
    }

    try {
        // El esquema oculta password por defecto; el login lo necesita para comparar.
        const usuario = await Usuario.findOne({ email: email.trim().toLowerCase() }).select('+password')
        if (!usuario || !(await bcrypt.compare(password, usuario.password))) {
            return res.status(401).json({ mensaje: 'Credenciales inválidas' })
        }

        // El token identifica al usuario y vence después de una hora.
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        return res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: datosPublicosUsuario(usuario)
        })
    } catch (error) {
        console.error('Error al iniciar sesión:', error.message)
        return res.status(500).json({ mensaje: 'Error al iniciar sesión' })
    }
}

module.exports = { registrar, login }
