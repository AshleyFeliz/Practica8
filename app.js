// Ashley Feliz 2025-0903
// Carga la configuración antes de acceder a las variables del entorno.
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())

// Los routers mantienen las rutas separadas de la configuración del servidor.
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

// El servidor solo inicia cuando MongoDB y la clave JWT están configurados.
const iniciarServidor = async () => {
    if (!process.env.MONGODB_URI) {
        console.error('Error: configura MONGODB_URI en el archivo .env')
        process.exitCode = 1
        return
    }

    if (!process.env.JWT_SECRET) {
        console.error('Error: configura JWT_SECRET en el archivo .env')
        process.exitCode = 1
        return
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('Conectado a MongoDB')

        const puerto = process.env.PORT || 3000
        app.listen(puerto, () => {
            console.log(`Servidor corriendo en http://localhost:${puerto}`)
        })
    } catch (error) {
        console.error('Error al conectar con MongoDB:', error.message)
        process.exitCode = 1
    }
}

iniciarServidor()
