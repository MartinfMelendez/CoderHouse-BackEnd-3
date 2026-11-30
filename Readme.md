# Proyecto ShipNow — Backend III

## 🎯 Objetivo del proyecto

Construir la estructura base de una API REST aplicando una arquitectura en capas, con separación de responsabilidades y una organización que facilite el mantenimiento y la escalabilidad del proyecto.

En esta primera etapa se prepara la estructura para los siguientes recursos:

- **Products:** estructura inicial para la gestión de productos.

## 🛠️ Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express :** framework para desarrollar la API REST.
- **JavaScript ES Modules (ESM):** sistema de módulos mediante `import` y `export`.
- **dotenv:** gestión de variables de entorno.
- **Nodemon:** reinicio automático del servidor durante el desarrollo.
- **MongoDB:** base de datos NoSQL.
- **Mongoose:** modelado y conexión con MongoDB.

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/MartinfMelendez/CoderHouse-BackEnd-3
```

### 2. Ingresar a la carpeta del proyecto

```bash
cd BackEnd-3
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

```env
PORT=8080
MONGO_URI=mONGO_URI
NODE_ENV=development

**Importante:** los valores son de ejemplo. La conexión a MongoDB y la autenticación con JWT corresponden a futuras implementaciones; no implica que estén activas en esta primera entrega. No subir el archivo `.env` al repositorio.

## ▶️ Ejecución del servidor

Para iniciar el servidor en modo desarrollo, ejecutar:

```bash
npm run dev
```

Este comando utiliza Nodemon para reiniciar automáticamente la aplicación cuando detecta cambios en los archivos.

Una vez iniciado el servidor, se podrá acceder a la API en:

```text
http://localhost:8080/api
```

El puerto utilizado dependerá del valor configurado en la variable de entorno `PORT`.


## 🗂️ Estructura del proyecto

La organización propuesta para el proyecto sigue una arquitectura en capas:
```text
BackEnd-3/
└── martinfmelendez-coderhouse-backend-3/
    ├── Readme.md
    ├── package.json
    ├── .env.example
    └── src/
        ├── app.js
        ├── server.js
        ├── config/
        │   ├── configDB.js
        │   └── variablesEnv.js
        ├── controllers/
        │   └── products.controller.js
        ├── DAO/
        │   ├── models/
        │   │   └── products.model.js
        │   └── mongo/
        │       └── products.mongo.js
        ├── middlewares/
        │   └── errorHanddler.js
        ├── repositories/
        │   └── products.repository.js
        ├── routers/
        │   ├── index.router.js
        │   └── products.router.js
        ├── services/
        │   └── products.service.js
        └── utils/
            ├── ErrorAPI.js
            ├── products.constants.js
            └── users.constants.js

```

## 📡 Endpoints de la API

La API utiliza el prefijo `/api` para organizar sus recursos.

### 2. Listado de productos

**GET** `/api/products`

Endpoint inicial para consultar los eventos disponibles. En esta primera etapa puede devolver una lista vacía.

Respuesta esperada:

```json
{
  "status": "success",
  "payload": []
}
```

Código HTTP esperado: `200 OK`.