// Ashley Feliz 2025-0903
const Producto = require('../models/Producto')

// Comparte la validación del cuerpo entre las operaciones de creación y edición.
const validarDatosProducto = ({ nombre, descripcion, precio }) => {
    if (
        typeof nombre !== 'string' || nombre.trim() === '' ||
        typeof descripcion !== 'string' || descripcion.trim() === '' ||
        precio === undefined || precio === null || precio === ''
    ) {
        return { mensaje: 'Los campos nombre, descripcion y precio son obligatorios' }
    }

    const precioNumerico = Number(precio)
    if (!Number.isFinite(precioNumerico) || precioNumerico < 0) {
        return { mensaje: 'El precio debe ser un número no negativo' }
    }

    return { nombre, descripcion, precio: precioNumerico }
}

const listarProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        return res.json(productos)
    } catch (error) {
        console.error('Error al listar productos:', error.message)
        return res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
}

const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        return res.json(producto)
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }

        console.error('Error al consultar producto:', error.message)
        return res.status(500).json({ mensaje: 'Error al obtener el producto' })
    }
}

const crearProducto = async (req, res) => {
    const datos = validarDatosProducto(req.body || {})
    if (datos.mensaje) {
        return res.status(400).json({ mensaje: datos.mensaje })
    }

    try {
        const nuevoProducto = await Producto.create(datos)
        return res.status(201).json(nuevoProducto)
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: 'Los datos del producto no son válidos' })
        }

        console.error('Error al crear producto:', error.message)
        return res.status(500).json({ mensaje: 'Error al crear el producto' })
    }
}

const actualizarProducto = async (req, res) => {
    const datos = validarDatosProducto(req.body || {})
    if (datos.mensaje) {
        return res.status(400).json({ mensaje: datos.mensaje })
    }

    try {
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            datos,
            { new: true, runValidators: true }
        )

        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        return res.status(200).json(productoActualizado)
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: 'Los datos del producto no son válidos' })
        }

        console.error('Error al actualizar producto:', error.message)
        return res.status(500).json({ mensaje: 'Error al actualizar el producto' })
    }
}

const eliminarProducto = async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)
        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        return res.status(200).json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }

        console.error('Error al eliminar producto:', error.message)
        return res.status(500).json({ mensaje: 'Error al eliminar el producto' })
    }
}

module.exports = {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}
