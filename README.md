# Full-Stack Headless Portfolio: Odoo + Next.js

Este repositorio representa una arquitectura moderna y escalable para un portafolio profesional y sistema de ventas, integrando la potencia de un ERP empresarial con un frontend de alto rendimiento.

## 🚀 Arquitectura "Headless"

El proyecto está dividido en dos grandes bloques desacoplados:

### 1. Backend (Odoo ERP)
Ubicado en la carpeta `/backend`. 
- **Tecnologías**: Odoo 17, Docker, PostgreSQL.
- **Función**: Actúa como el "Cerebro" del sistema. Gestiona el inventario de arte, el seguimiento de proyectos de ingeniería y la base de datos de clientes.
- **Conectividad**: Expone datos a través de JSON-RPC.

### 2. Frontend (Next.js 15)
Ubicado en la carpeta `/frontend` (actualmente `odoo-frontend`).
- **Tecnologías**: React, Tailwind CSS, Framer Motion, TypeScript.
- **Función**: Una interfaz "picante", rápida y estética. Consume los datos de Odoo para presentar un portafolio profesional y una tienda de arte visualmente impactante.
- **Performance**: Optimizado con Server-Side Rendering (SSR) y Static Site Generation (SSG).

---

## 🛠️ Cómo ejecutar el proyecto

### Requisitos previos
- Docker & Docker Compose
- Node.js & pnpm

### Pasos para iniciar

1.  **Iniciar el Backend**:
    ```bash
    cd backend
    docker-compose up -d
    ```
2.  **Iniciar el Frontend**:
    ```bash
    cd frontend
    pnpm install
    pnpm dev
    ```
3.  **Acceso**:
    - Odoo: [http://localhost:8069](http://localhost:8069)
    - Web: [http://localhost:4000](http://localhost:4000)

---

## 👤 Autor
**Augusto Baralo** - Ingeniero de Sistemas & Artista Visual.
Especializado en arquitecturas híbridas y soluciones escalables.

---
*Este proyecto es una demostración de integración de sistemas complejos con interfaces de usuario modernas.*
