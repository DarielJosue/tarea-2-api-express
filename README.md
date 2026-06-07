# API REST — Copa Mundial de la FIFA

API REST construida con **Node.js + Express** y persistencia en **SQLite** (módulo nativo
`node:sqlite`). Expone información sobre las distintas ediciones de la Copa Mundial de la FIFA
(año, sede, campeón, subcampeón, goleador, etc.) y permite listarlas, consultarlas por slug,
filtrarlas por país campeón, obtener una al azar y buscar por texto.

> Laboratorio individual del curso. 

## Tecnologías

- **Node.js 22+** (usa el módulo nativo `node:sqlite`, sin dependencias externas de SQLite)
- **Express 5** — framework de rutas
- **Zod 4** — validación de entrada
- **nodemon** (solo desarrollo)
- **pnpm** como gestor de paquetes

## Estructura del proyecto

```
.
│   .gitignore
│   index.js              # Servidor Express y definición de rutas
│   package.json
│   pnpm-lock.yaml
│
├───data
│       CREATE.SQL        # Script SQL que crea la tabla
│       createdb.js       # Puebla la BD SQLite a partir de data.json
│       data.json         # Datos fuente (8 ediciones)
│       mundiales.js      # Patrón repositorio (consultas a SQLite)
│       mundiales.db      # Base de datos SQLite (generada, NO versionada)
│
├───public
│   └───imagenes          # Imágenes .avif de cada edición
│
└───routes
    └───mundiales
            getAll.js
            getBySlug.js
            getByChampion.js
            random.js
            search.js
            search.schema.js  # Esquema de validación Zod
```

## Requisitos previos

- [Node.js](https://nodejs.org/) **22 o superior** (probado en v25). Comprobar con `node --version`.
- [pnpm](https://pnpm.io/) (`npm install -g pnpm`).

## Instalación

```bash
pnpm install
```

## Poblar la base de datos

La base de datos SQLite (`data/mundiales.db`) **no** se versiona: se genera a partir de
`data/data.json`. Ejecutar **una vez** antes de levantar el servidor (o cada vez que cambien
los datos):

```bash
pnpm run createdb
# equivale a: node data/createdb.js
```

Salida esperada:

```
Database created with 8 editions at .../data/mundiales.db
```

## Ejecutar el servidor

```bash
pnpm start          # node --watch index.js  (recarga al guardar)
# o, en desarrollo:
pnpm run dev        # nodemon index.js
```

El servidor queda en **http://localhost:4321/**.

## Endpoints

| Método | Ruta                       | Descripción                                                        |
| ------ | -------------------------- | ------------------------------------------------------------------ |
| GET    | `/`                        | Información de la API                                               |
| GET    | `/mundiales`               | Lista de *slugs*. Con `?include=full` devuelve los objetos completos |
| GET    | `/mundial/:slug`           | Detalle de una edición. **404** si no existe                       |
| GET    | `/campeon/:pais`           | *Slugs* de las ediciones ganadas por ese país (`[]` si ninguna)    |
| GET    | `/random`                  | Una edición al azar                                                |
| GET    | `/search/:text`            | Busca el texto en todos los campos. **400** si tiene menos de 3 caracteres |
| GET    | `/imagenes/*`              | Imágenes estáticas (ej. `/imagenes/qatar-2022.avif`)               |

### Códigos de estado

| Código | Significado | Cuándo |
| ------ | ----------- | ------ |
| `200`  | OK          | La petición fue exitosa y se devuelven datos |
| `400`  | Bad Request | La validación de entrada (Zod) falló |
| `404`  | Not Found   | No existe el recurso o la ruta no está definida |

### Sobre las imágenes

Cada edición tiene un campo `imagen` con el **nombre del archivo** (ej. `qatar-2022.avif`).
La imagen se sirve de forma estática y puede abrirse en el navegador anteponiendo
`/imagenes/`:

```
http://localhost:4321/imagenes/qatar-2022.avif
```

## Pruebas con httpie / xh

Instalar un cliente HTTP de consola:

```bash
# httpie
pip install httpie          # comando: http

# o xh (más rápido, soporta HTTP/2)
winget install ducaale.xh   # Windows
# cargo install xh          # con Rust
```

Comandos de prueba (puerto `4321`):

```bash
xh GET :4321/mundiales
xh GET :4321/mundiales include==full
xh GET :4321/mundial/qatar-2022
xh GET :4321/mundial/inexistente    # -> 404 JSON
xh GET :4321/campeon/Argentina
xh GET :4321/random
xh GET :4321/search/final
xh GET :4321/search/ab              # -> 400 JSON (minimo 3)
```

### Resultados

**`GET :4321/mundiales`** → `200`

```json
["qatar-2022","rusia-2018","brasil-2014","sudafrica-2010","alemania-2006","corea-japon-2002","francia-1998","mexico-1986"]
```

**`GET :4321/mundiales include==full`** → `200` (primera edición de la lista)

```json
{
  "nombre": "Copa Mundial Qatar 2022",
  "anio": 2022,
  "sede": "Qatar",
  "campeon": "Argentina",
  "subcampeon": "Francia",
  "goleador": "Kylian Mbappe",
  "equipos": 32,
  "imagen": "qatar-2022.avif",
  "slug": "qatar-2022",
  "resumen": "Argentina campeon tras una final epica ante Francia.",
  "descripcion": "Primer Mundial en Medio Oriente; Argentina gano en penales su tercer titulo de la mano de Lionel Messi."
}
```

**`GET :4321/mundial/qatar-2022`** → `200` (objeto completo, igual que arriba)

**`GET :4321/mundial/inexistente`** → `404`

```json
{ "error": "World Cup edition not found" }
```

**`GET :4321/campeon/Argentina`** → `200`

```json
["qatar-2022","mexico-1986"]
```

**`GET :4321/random`** → `200` (un objeto de edición al azar)

**`GET :4321/search/final`** → `200`

```json
["qatar-2022","rusia-2018","brasil-2014","alemania-2006","corea-japon-2002","francia-1998"]
```

**`GET :4321/search/ab`** → `400`

```json
{ "error": "Search must have at least 3 characters" }
```

### Capturas

Las capturas de pantalla de las pruebas anteriores están en la carpeta [`docs/`](docs/).

## Datos

Se incluyen **8 ediciones** del Mundial (mínimo requerido: 6), con Argentina y Francia como
campeones en dos ediciones cada uno para ejemplificar `/campeon/:pais`.

Ver fuentes en [REFERENCIAS.md](REFERENCIAS.md).
