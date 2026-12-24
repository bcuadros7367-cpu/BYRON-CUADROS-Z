# Gestión de Rescate y Adopción Animal

El proyecto reúne el prototipo visual del refugio y la API REST de la actividad 8. La API permite registrar rescates, consultar expedientes, actualizar su estado y eliminarlos. Los datos se conservan en MongoDB.

**Byron Alexander Cuadros Zambrano** · Universidad Técnica de Manabí  
Tecnologías de la Información · Desarrollo de Sistemas Informáticos · Unidad IV  
Docente — Ing. Jorge Zambrano Cedeño, Mg. · Septiembre de 2026 a enero de 2027

[Repositorio institucional](https://github.com/bcuadros7367-cpu/BYRON-CUADROS-Z/) · [Instalación](#instalación-local) · [API REST](#api-rest) · [Pruebas](#pruebas-y-capturas)

## Prototipo y sistema de diseño

Las páginas de las unidades anteriores se pueden abrir directamente en el navegador. Funcionan como demostración visual sin instalar dependencias. Su integración con la API corresponde a la actividad 9.

| Archivo | Contenido |
|---|---|
| [index.html](index.html) | Inicio del sitio |
| [reportar.html](reportar.html) | Formulario para reportar un rescate |
| [rescates.html](rescates.html) | Listado de casos |
| [design-system.html](design-system.html) | Muestra de componentes reutilizables |
| [style.css](style.css) | Variables de color, estilos y reglas de diseño adaptable |

El prototipo utiliza HTML5 semántico y CSS3. Incluye botones principales, secundarios y de peligro, formularios con indicadores de enfoque, tarjetas de animales, etiquetas de urgencia y estado, y alertas informativas, de advertencia, error y confirmación. Los estilos se adaptan a computadoras, tabletas y teléfonos e incluyen efectos al pasar el puntero.

### Paleta de colores

| Color | Uso |
|---|---|
| Azul principal | Acciones y elementos principales |
| Azul oscuro | Encabezados y textos destacados |
| Naranja | Acciones secundarias y advertencias |
| Azul claro | Fondos y elementos secundarios |
| Verde | Confirmaciones y estados satisfactorios |
| Rojo | Acciones de peligro |

## Backend de la actividad 8

El servidor recibe solicitudes HTTP y devuelve respuestas JSON. Las rutas llaman al controlador, que consulta o modifica los expedientes mediante el modelo de Mongoose.

| Archivo | Responsabilidad |
|---|---|
| [index.js](backend/src/index.js) | Configura Express, CORS y las rutas. Inicia el servidor tras conectar con MongoDB. |
| [database.js](backend/src/config/database.js) | Abre la conexión con MongoDB. |
| [Rescate.js](backend/src/models/Rescate.js) | Define los campos y las validaciones. |
| [rescateController.js](backend/src/controllers/rescateController.js) | Procesa las cinco operaciones y maneja los errores. |
| [rescateRoutes.js](backend/src/routes/rescateRoutes.js) | Asocia cada método y ruta con su función. |
| [.env.example](backend/.env.example) | Proporciona la configuración local de ejemplo. |

### Entorno utilizado

Node.js 24.15.0, npm 11.12.1 y MongoDB Community Server. El backend usa Express 5.3.0, Mongoose 9.13.6, CORS 2.8.6 y Dotenv 18.0.10. Nodemon 3.1.14 permite reiniciar el servidor durante el desarrollo. Las versiones se registran en [package-lock.json](backend/package-lock.json).

## Instalación local

Se necesita Git, Node.js con npm y una instancia local de MongoDB en ejecución. Los comandos están preparados para Git Bash. MongoDB Compass y Postman son opcionales.

1. Para una instalación nueva, clona la rama del backend y entra en su carpeta.

   ```bash
   git clone -b feature/backend-api https://github.com/bcuadros7367-cpu/BYRON-CUADROS-Z.git
   cd BYRON-CUADROS-Z/backend
   ```

2. Instala las dependencias y crea el archivo de configuración si todavía no existe.

   ```bash
   npm ci
   cp -n .env.example .env
   ```

3. Comprueba los valores de `.env`. La base local se llama `rescate_animales` y la colección se llama `rescates`.

   ```dotenv
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/rescate_animales
   ```

4. Inicia el servidor con `npm run dev` para desarrollo o `npm start` para ejecución normal. Mantén abierta la terminal.

5. Abre [la ruta principal](http://localhost:3000/) y luego [el listado de rescates](http://localhost:3000/rescates). Si la base está vacía, la consulta devuelve `[]`. Los registros de las capturas pertenecen a la base local de prueba y no se incluyen en el repositorio.

## Modelo de datos

| Campo | Tipo | Regla |
|---|---|---|
| `_id` | ObjectId | Identificador automático |
| `titulo` | String | Obligatorio |
| `descripcion` | String | Obligatoria |
| `categoria` | String | Perro, Gato o Silvestre |
| `urgencia` | String | Alta, Media o Baja |
| `estado` | String | Rescatado, En Tratamiento, En Adopción o Adoptado. El valor inicial es Rescatado si se omite. |
| `createdAt` | Date | Fecha de creación |
| `updatedAt` | Date | Fecha de la última modificación |

## API REST

La dirección base es `http://localhost:3000`. En Postman, selecciona **Body → raw → JSON** para POST y PUT. Sustituye `:id` por el valor de `_id` recibido al crear el expediente.

| Método | Ruta | Operación | Respuesta esperada |
|---|---|---|---|
| GET | `/rescates` | Listar los casos del más reciente al más antiguo | 200 OK |
| GET | `/rescates/:id` | Consultar un expediente | 200 OK |
| POST | `/rescates` | Registrar un rescate | 201 Created |
| PUT | `/rescates/:id` | Modificar los campos enviados | 200 OK |
| DELETE | `/rescates/:id` | Eliminar el expediente indicado | 200 OK |

### Registrar un caso

Envía este cuerpo a `POST /rescates` y conserva el identificador que aparece en `rescate._id`.

```json
{
  "titulo": "Perro herido en la vía pública",
  "descripcion": "Perro de color café encontrado con una lesión en la pata delantera en el centro de Portoviejo.",
  "categoria": "Perro",
  "urgencia": "Alta",
  "estado": "Rescatado"
}
```

### Actualizar el seguimiento

Envía estos campos a `PUT /rescates/:id`. Consulta el mismo ID con GET para comprobar que se conservaron el título y la descripción.

```json
{
  "urgencia": "Media",
  "estado": "En Tratamiento"
}
```

### Comprobar errores

- **400 Bad Request** — Un identificador con formato incorrecto o una categoría fuera de la lista se rechazan. Al enviar «Caballo» como categoría se obtuvo la siguiente respuesta.

  ```json
  {
    "mensaje": "Datos no válidos",
    "errores": ["Categoría no válida"]
  }
  ```

- **404 Not Found** — Para verificar la eliminación, crea un caso temporal, elimínalo con DELETE y consulta de nuevo su identificador. El mensaje esperado es «Rescate no encontrado».
- **500 Internal Server Error** — El controlador devuelve un mensaje general si se produce un error interno inesperado.

## Pruebas y capturas

Las pruebas se realizaron en Postman y se contrastaron con los documentos almacenados en MongoDB Compass. La consulta individual devolvió el expediente solicitado con 200 OK. Para probar DELETE se utilizó un expediente temporal.

### Inicio del servidor
![Conexión a MongoDB e inicio del servidor en el puerto 3000](docs/capturas/servidor.png)

### Registro mediante POST
![Respuesta 201 Created al registrar un rescate](docs/capturas/post.png)

### Persistencia en MongoDB
![Expedientes en la colección rescates de MongoDB Compass](docs/capturas/mongo.png)

### Consulta mediante GET
![Listado de expedientes en formato JSON](docs/capturas/get.png)

### Actualización mediante PUT
![Cambio de urgencia y estado del expediente](docs/capturas/put.png)

### Eliminación mediante DELETE
![Confirmación de la eliminación del expediente temporal](docs/capturas/delete.png)

## Control de versiones

Las ramas de maquetación, diseño adaptable y componentes visuales corresponden a las unidades anteriores. Para la actividad 8, la rama `feature/backend-api` parte de `develop`. La integración del backend se realiza mediante una solicitud de cambios hacia `develop`. La rama principal es `main`.

El archivo `.gitignore` excluye `.env` y `node_modules/`. El repositorio incluye la plantilla de configuración y los archivos de dependencias para reproducir el entorno local.

© 2026 BACZ
