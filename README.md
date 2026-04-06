# 🍽️ API-Comidas — Backend CEDIS

Servicio **REST API** desarrollado en **TypeScript** con **Express** que actúa como backend para una aplicación de solicitud de comidas dentro de un Centro de Distribución (CEDIS). Permite a las distintas áreas registrar sus pedidos de desayunos y comidas del día, y al administrador gestionarlos, exportarlos y controlar el acceso a la app.

---

## 🚀 Tecnologías utilizadas

| Tecnología | Versión | Uso |
|---|---|---|
| Node.js + TypeScript | `^5.9` | Lenguaje principal |
| Express | `^5.2` | Framework HTTP |
| MySQL2 | `^3.18` | Base de datos relacional |
| bcrypt | `^6.0` | Hash seguro de PINs |
| jsonwebtoken | `^9.0` | Autenticación JWT |
| nodemailer | `^8.0` | Envío de correos |
| ExcelJS | `^4.4` | Exportación a Excel (.xlsx) |
| PDFKit | `^0.17` | Exportación a PDF |
| dotenv | `^17.3` | Variables de entorno |

---

## 🏛️ Arquitectura — Clean Architecture

El proyecto sigue los principios de **Clean Architecture**, separando claramente las responsabilidades en cuatro capas independientes:

```
src/
├── domain/                  ← 🧠 Núcleo del negocio (sin dependencias externas)
│   ├── entities/            ← Entidades: Usuario, Pedido, MenuSemanal, SolicitudCambio, AdminPin
│   ├── repositories/        ← Interfaces/contratos de los repositorios
│   └── events/              ← Definición de eventos de dominio
│
├── application/             ← ⚙️ Lógica de negocio (casos de uso)
│   ├── use-cases/           ← Un archivo por caso de uso (20+ casos de uso)
│   └── services/            ← Servicios de aplicación
│
├── infrastructure/          ← 🔧 Implementaciones concretas
│   ├── repositories/        ← Implementaciones MySQL de los repositorios
│   ├── database/            ← Conexión al pool de MySQL
│   └── events/              ← SimpleEventBus (patrón Observer)
│
├── interfaces/              ← 🌐 Capa de entrada/salida
│   └── controllers/         ← Controladores Express (uno por dominio)
│
├── config/                  ← Variables de entorno y configuración
├── app.ts                   ← Inicialización de Express
└── server.ts                ← Punto de entrada, inyección de dependencias
```

### ¿Por qué Clean Architecture?

- **Independencia del framework**: La lógica de negocio no depende de Express.
- **Testabilidad**: Los casos de uso pueden probarse sin levantar la base de datos.
- **Mantenibilidad**: Cambiar MySQL por otro motor solo afecta la capa de infraestructura.

---

## 🎨 Patrones de Diseño implementados

### 1. 🗂️ Repository Pattern
Cada entidad tiene una **interfaz de repositorio** en `domain/repositories/` y su **implementación concreta** en `infrastructure/repositories/`. Esto desacopla la lógica de negocio del motor de base de datos.

```
IMenuRepository          →  MySqlMenuRepository
IPedidoRepository        →  MySqlPedidoRepository
IAdminRepository         →  MySqlAdminRepository
IUsuarioRepository       →  MySqlUsuarioRepository
ISolicitudCambioRepository → MySqlSolicitudCambioRepository
IConfiguracionRepository →  MySqlConfiguracionRepository
```

### 2. 🛡️ Proxy Pattern
**`PedidoRepositoryProxy`** envuelve al `MySqlPedidoRepository` y verifica si la app está bloqueada antes de permitir crear pedidos. Aplica **control de acceso transparente** sin modificar el repositorio original.

### 3. 📡 Observer Pattern (Event Bus)
**`SimpleEventBus`** implementa un bus de eventos que permite publicar y suscribirse a eventos de dominio (ej. al crearse un pedido). Esto desacopla la lógica de negocio de efectos secundarios como notificaciones por correo.

### 4. 🎯 Use Case Pattern
Cada operación del sistema es un **caso de uso independiente** con un único método `execute()`. Esto aplica el **Principio de Responsabilidad Única (SRP)** al máximo nivel.

---

## 📐 Principios SOLID aplicados

| Principio | Aplicación en el proyecto |
|---|---|
| **S** — Single Responsibility | Cada caso de uso hace exactamente una cosa |
| **O** — Open/Closed | Los repositorios son extensibles sin modificar el dominio |
| **L** — Liskov Substitution | `PedidoRepositoryProxy` sustituye a `MySqlPedidoRepository` sin romper contratos |
| **I** — Interface Segregation | Interfaces separadas por dominio (`IMenuRepository`, `IPedidoRepository`, etc.) |
| **D** — Dependency Inversion | Los controladores y casos de uso dependen de interfaces, no de implementaciones concretas |

---

## 📋 Entidades del dominio

### `Usuario`
Representa un área del CEDIS (Expedición, Recibo, Sistemas, etc.). Tiene un flag `es_admin` para diferenciar al administrador.

### `Pedido`
Solicitud diaria de desayunos y comidas de un área. Estados: `ACTIVO`, `PENDIENTE_CAMBIO`, `CANCELADO`. Restricción única por área/día.

### `MenuSemanal`
Menú de la semana configurado por el administrador. Incluye desayuno y comida para cada día de lunes a domingo.

### `SolicitudCambio`
Permite a un área solicitar modificar su pedido del día. El admin aprueba o rechaza la solicitud.

### `AdminPin`
PIN diario con hash bcrypt que el sistema usa para autenticar al administrador. Se renueva cada día.

---

## 🗄️ Base de datos

```sql
-- Esquema principal
comidas_cedis
├── usuarios          (áreas del CEDIS + admin)
├── menu_semanal      (menú de lunes a domingo)
├── pedidos           (solicitud diaria por área, única por día)
├── solicitudes_cambio (modificaciones pendientes de aprobación)
├── admin_pin         (PIN hasheado diario del administrador)
└── configuracion     (clave-valor: ej. app_bloqueada = true/false)
```

Para inicializar la base de datos, ejecuta el archivo `Base de datos.sql` incluido en la raíz del proyecto.

---

## 🔌 Endpoints de la API

### 👤 Usuarios
| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/usuarios` | Obtener todas las áreas/usuarios |
| `GET` | `/usuarios/:id` | Obtener un usuario por ID |

### 🍱 Pedidos
| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/pedidos` | Crear un nuevo pedido (área + fecha + cantidades) |
| `GET` | `/pedidos/hoy` | Obtener el pedido del día de un usuario específico |
| `GET` | `/admin/pedidos` | Listar pedidos por fecha (query: `?fecha=YYYY-MM-DD`) |
| `GET` | `/admin/pedidos/hoy` | Listar todos los pedidos del día actual |
| `GET` | `/admin/pedidos/hoy/excel` | Exportar pedidos del día a **Excel (.xlsx)** |
| `GET` | `/admin/pedidos/hoy/pdf` | Exportar pedidos del día a **PDF** |

### 📅 Menú Semanal
| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/admin/menu/actual` | Obtener el menú de la semana vigente |
| `POST` | `/admin/menu` | Crear un nuevo menú semanal |
| `PUT` | `/admin/menu/:id` | Actualizar un menú existente |
| `DELETE` | `/admin/menu/:id` | Eliminar un menú |

### 🔄 Solicitudes de Cambio
| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/solicitudes` | Crear solicitud de modificación de pedido |
| `GET` | `/admin/solicitudes` | Ver solicitudes pendientes de aprobación |
| `PATCH` | `/admin/solicitudes/:id/aprobar` | Aprobar una solicitud |
| `PATCH` | `/admin/solicitudes/:id/rechazar` | Rechazar una solicitud |

### 🔐 Administración
| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/admin/login` | Autenticarse con PIN (devuelve `autorizado: true/false`) |
| `POST` | `/admin/pin` | Actualizar el PIN del administrador |
| `POST` | `/admin/pin/generar` | *(Solo dev)* Generar un PIN de prueba |
| `POST` | `/admin/bloquear` | Bloquear la aplicación (impide nuevos pedidos) |
| `POST` | `/admin/desbloquear` | Desbloquear la aplicación |
| `GET` | `/admin/estado` | Consultar si la app está bloqueada |
| `GET` | `/health` | Health check del servidor |

---

## ⚙️ Instalación y configuración

### 1. Clonar el repositorio
```bash
git clone https://github.com/CarlosPaz64/API-Comidas.git
cd API-Comidas
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=comidas_cedis
JWT_SECRET=tu_secreto_jwt
```

### 5. Ejecutar en desarrollo
```bash
npm run dev
```

### 6. Compilar y ejecutar en producción
```bash
npm run build
npm start
```

---

## 🔑 Seguridad

- Los PINs se almacenan con **hash bcrypt** (nunca en texto plano).
- El PIN del administrador se renueva **por fecha** (existe un PIN por día).
- La app puede **bloquearse remotamente** por el administrador, impidiendo la creación de pedidos mediante el patrón Proxy.
- CORS habilitado para permitir peticiones desde el frontend.

---

## 📦 Scripts disponibles

```bash
npm run dev    # Inicia el servidor en modo desarrollo con recarga automática
npm run build  # Compila TypeScript a JavaScript en /dist
npm start      # Ejecuta el servidor compilado
```

---
