// Ashley Feliz 2025-0903
const jwt = require('jsonwebtoken')

const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization
    // Acepta únicamente el formato Authorization: Bearer <token>.
    const coincidencia = /^Bearer\s+(\S+)$/i.exec(encabezado || '')

    if (!coincidencia) {
        return res.status(401).json({ mensaje: 'Token no proporcionado' })
    }

    try {
        const usuario = jwt.verify(coincidencia[1], process.env.JWT_SECRET)
        if (!usuario || typeof usuario !== 'object' || !usuario.id) {
            return res.status(401).json({ mensaje: 'Token inválido o expirado' })
        }

        req.usuario = usuario
        return next()
    } catch {
        return res.status(401).json({ mensaje: 'Token inválido o expirado' })
    }
}

module.exports = verificarToken
