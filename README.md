# API REST - Gestión de Categorías y Productos

API REST desarrollada con **Node.js, Express y Sequelize (MySQL)** que implementa operaciones CRUD completas sobre dos tablas relacionadas (`categorias` y `productos`).

## Modelo de Datos y Relación
- **Categorías (`categorias`)**: `id` (PK), `nombre` (UNIQUE), `descripcion`, `estado`.
- **Productos (`productos`)**: `id` (PK), `nombre`, `precio`, `stock`, `estado`, `categoria_id` (FK -> `categorias.id`).
- **Relación (`1:N`)**: Una categoría puede tener muchos productos asociados y cada producto pertenece a una categoría.

## Instalación y Ejecución
1. Instalar dependencias:
   ```bash
   npm install