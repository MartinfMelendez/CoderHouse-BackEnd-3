# Proyecto ShipNow — Backend III

## 🎯 Objetivo del proyecto

Construir la estructura base de una API REST aplicando una arquitectura en capas, con separación de responsabilidades y una organización que facilite el mantenimiento y la escalabilidad del proyecto.

En esta primera etapa se prepara la estructura para los siguientes recursos:

- **Products:** estructura inicial para la gestión de productos.

### Separación de responsabilidades

Decidí separar el proyecto en Controller, Service y Repository para mantener el código más ordenado y fácil de entender.

Controller: recibe las peticiones y devuelve las respuestas HTTP.
Service: se encarga de la lógica del negocio, las validaciones y las reglas de la aplicación.
Repository (DAO): se encarga de comunicarse con la base de datos, realizando las consultas y operaciones necesarias.
La idea de esta separación es que cada parte tenga una responsabilidad específica, evitando mezclar lógica de negocio con consultas a la base de datos y haciendo que el proyecto sea más fácil de mantener y modificar en el futuro.


## 🛠️ Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express :** framework para desarrollar la API REST.
- **JavaScript ES Modules (ESM):** sistema de módulos mediante `import` y `export`.
- **dotenv:** gestión de variables de entorno.
- **Nodemon:** reinicio automático del servidor durante el desarrollo.
- **MongoDB:** base de datos NoSQL.
- **Mongoose:** modelado y conexión con MongoDB.
- **ZOD:** para validacion de datos.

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
MONGO_URI=MONGO_URI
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

├── src/
│   ├── config/
│   │   ├── configDB.js
│   │   └── variablesEnv.js
│   ├── controllers/
│   │   ├── products.controller.js
│   │   └── users.controller.js
│   ├── DAO/
│   │   ├── models/
│   │   │   ├── products.model.js
│   │   │   └── users.model.js
│   │   └── mongo/
│   │       ├── products.mongo.js
│   │       └── users.mongo.js
│   ├── middlewares/
│   │   └── errorHanddler.js
│   ├── repositories/
│   │   ├── products.repository.js
│   │   └── users.repository.js
│   ├── routers/
│   │   ├── index.router.js
│   │   ├── products.router.js
│   │   └── users.router.js
│   ├── services/
│   │   ├── products.service.js
│   │   └── users.service.js
│   ├── utils/
│   │   ├── ErrorAPI.js
│   │   ├── hashPassword.js
│   │   ├── product.create.js
│   │   ├── products.constants.js
│   │   ├── user.create.js
│   │   └── users.constants.js
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
└── Readme.md


```

## 📡 Endpoints de la API

La API utiliza el prefijo `/api` para organizar sus recursos.

### 5. Listado de productos

**POST** `/api/products/create`

Endpoint para crear un producto nuevo. Se utiliza la libreria de ZOD para validar los datos ingresado por el usuario. 

Respuesta esperada:

```json
{"Status":"success",
"payload":{"name":"WEBCAM HD 1080P",
            "price":55000,
            "category":"ACCESORIOS",
            "status":"DISCONTINUED","_id":"6b14321eb98da4f324ec8303",            "__v":0
          }
}
```

Código HTTP esperado: `201 Created`.

Se valida de que la descripcion del producto no este previamente cargada. Si esta se repite con algun producto ya cargado se lanzara un rerror.

Respuesta esperada:

```json
{"success":"false",
"name":"APIError",
"message":"El producto con nombre WEBCAM HD 1080P ya existe"}
```
Código HTTP esperado: `409 Conflict`

**GET** `/api/products`

Endpoint inicial para consultar los productos disponibles. 

Respuesta esperada:

```json
{
  "status": "success",
  "payload": []
}
```

Código HTTP esperado: `200 OK`.

**GET** `/api/products/:id`

Endpoint para buscar un producto por id. 

Respuesta esperada:

```json
{"Status":"success","payload":{"_id":"6b15db8a4bdf4644480451c6",
"name":"WEBCAM HD 1080P",
"price":55000,
"category":"ACCESORIOS",
"status":"DISCONTINUED","__v":0}}
```

Código HTTP esperado: `200 OK`.

**DELETE** `/api/products/:id`

Endpoint para eliminar un producto por id. 

Respuesta esperada:

```json
{"Status":"success",
"message":"Producto con id 6b1432ceb98da4f324ec8304 eliminado"}
```

Código HTTP esperado: `200 OK`.

En caso de que el id ingresa no pertenezca a algun producto, el sistema enviara un mensaje de error indicando producto inexistente.

````json
{"success":"false",
"name":"APIError",
"message":"Producto no encontrado"}
````

### 6. Listado de usuarios

**POST** `/api/users/create`

Endpoint para crear un usuario nuevo. Se utiliza la libreria de ZOD para validar los datos ingresado por el usuario. 

Respuesta esperada:

```json
{"success":true,
"data":{"name":"Juan",
        "last_name":"Perez",
        "email":"juan.perez@example.com"}
}
```

Código HTTP esperado: `201 Created`.

Se valida de que el email no este previamente cargada. Si ya se encuentra registado se lanzara un rerror.

Respuesta esperada:

```json
{"success":"false",
"name":"APIError",
"message":"Ya existe un usuario con el correo electrónico: juan.perez@example.com"}
```
Código HTTP esperado: `409 Conflict`

**GET** `/api/users`

Endpoint inicial para consultar los usuarios disponibles. Solo se devuelve la informacion relevante para el usuario

Respuesta esperada:

```json
{"success":true,"
data":[{"_id":"6b15df3056bcab68acc5c760",
        "first_name":"Juan","
        last_name":"Perez",
        "email":"juan.perez@example.com","__v":0
        }
      ]
}
```

Código HTTP esperado: `200 OK`.

**GET** `/api/users/:email`

Endpoint para buscar un usuario por email. 

Respuesta esperada:

```json
{"success":true,
"data":{"name":"Juan",
        "last_name":"Perez",
        "email":"juan.perez@example.com"
        }
}
```

Código HTTP esperado: `200 OK`.

**PUT** `/api/users/:email`

Endpoint para actualizar un usuario por email. Se valida la carga de datos con ZOD.

Respuesta esperada:

```json
{"success":true,
"data":{"_id":"6b15df3056bcab68acc5c760",
        "first_name":"Martin",
        "last_name":"Perez",
        "email":"juan.perez@example.com","__v":0}}
```

Código HTTP esperado: `200 OK`.

En caso de que el email ingresa no pertenezca a algun usuario, el sistema enviara un mensaje de error indicando que el usuario es inexistente.

````json
{"success":"false","name":"APIError","message":"No se encontró un usuario con el correo electrónico: juan@example.com"}
````

**DELETE** `/api/users/:email`

Endpoint para eliminar un usuario por email. 

Respuesta esperada:

```json
{"success":true,"data":{"acknowledged":true,"deletedCount":1}}
```

Código HTTP esperado: `200 OK`.

En caso de que el email ingresa no pertenezca a algun usuario, el sistema enviara un mensaje de error indicando usuario inexistente.

````json
{"success":"false","name":"APIError","message":"No se encontró un usuario con el correo electrónico: juan.perez@example.com"}
````

