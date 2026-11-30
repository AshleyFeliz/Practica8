// Ashley Feliz 2025-0903
const express = require('express')
const { registrar, login } = require('../controllers/authController')

const router = express.Router()

// El registro y el login son públicos.
router.post('/registro', registrar)
router.post('/login', login)

module.exports = router
