# Práctica 8 - Arquitectura MVC y autenticación con JWT

## Cómo ejecutar

```bash
npm install
npm start
```

La API corre en http://localhost:3000 (o el puerto configurado en `.env`).
La aplicación se conecta a MongoDB antes de iniciar el servidor.

## Configuración de MongoDB

Edita `.env` en la raíz y configura `MONGODB_URI` con la cadena de conexión
de tu base MongoDB. Estos son valores de ejemplo; reemplaza la URI según tu
configuración. Para MongoDB local:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/tienda
PORT=3000
JWT_SECRET=una_clave_larga_y_dificil_de_adivinar
```

Para Atlas, usa la cadena que entrega MongoDB Atlas y conserva `/tienda` como
nombre de la base de datos. El siguiente formato usa datos ficticios y solo
muestra dónde van el usuario, la contraseña y el clúster:

```env
MONGODB_URI=mongodb+srv://usuario_ejemplo:clave_ejemplo@cluster0.ejemplo.mongodb.net/tienda
PORT=3000
JWT_SECRET=una_clave_larga_y_dificil_de_adivinar
```

No uses los valores de muestra como credenciales. Usa una clave JWT larga y
secreta, y no compartas ni subas tu `.env`; puede contener datos privados y está
excluido por `.gitignore`.

El modelo en `models/Producto.js` requiere `nombre`, `descripcion` y un `precio`
numérico no negativo. Los productos se guardan en la colección `productos`.
Las contraseñas de usuario se guardan cifradas con bcrypt y nunca se incluyen
en las respuestas.

## Endpoints

| Método | Ruta              | Acceso |
|--------|-------------------|--------|
| POST   | /auth/registro    | Público |
| POST   | /auth/login       | Público |
| GET    | /productos        | Público |
| GET    | /productos/:id    | Público |
| POST   | /productos        | Token JWT |
| PUT    | /productos/:id    | Token JWT |
| DELETE | /productos/:id    | Token JWT |

El registro recibe `nombre`, `email` y `password`; el login recibe `email` y
`password`. El login entrega un JWT válido durante una hora. En las operaciones
protegidas envía el encabezado `Authorization: Bearer TU_TOKEN`. Las rutas de
creación y actualización de productos reciben un JSON con `nombre`,
`descripcion` y `precio`.
