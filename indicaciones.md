# Parcial: Diseño y Desarrollo de API's
**Fecha:** 16 de junio del 2026  
**Docente:** Ing. Alex Mendoza  

## FreelanceHub API
### Plataforma de publicación de servicios freelance

---

## Objetivo del proyecto
Diseñar y desarrollar una pequeña API en NestJS que permita registrar freelancers y publicar servicios profesionales para intercambio o contratación.

Los usuarios autenticados podrán publicar sus servicios, mientras que cualquier visitante podrá explorar el catálogo de servicios disponibles sin necesidad de autenticarse.

**Este proyecto evaluará la capacidad de:**
* Estructurar un proyecto NestJS
* Usar TypeORM con PostgreSQL
* Implementar autenticación con JWT
* Proteger rutas con AuthGuard
* Documentar el API con Swagger

---

## Requerimientos

### 1. Entidades

#### a. User (Freelancer)
* **id:** `number` (PK, autogenerado)
* **email:** `string` (único)
* **name:** `string`
* **password:** `string` (solo para simular login con JWT)

> 💡 **Nota:** Solo se requiere un login simulado, no es necesario cifrar la contraseña ni registrar nuevos usuarios desde Postman o frontend. Los usuarios pueden estar guardados directamente en la base de datos mediante un seed.

#### b. Service (Servicio freelance)
* **id:** `number` (PK, autogenerado)
* **title:** `string` - nombre del servicio (ej: "Diseño de logo profesional")
* **category:** `string` - categoría del servicio (ej: Diseño, Desarrollo, Marketing, Redacción)
* **description:** `string` - descripción detallada de lo que incluye el servicio
* **price:** `number` - precio estimado en dólares
* **provider:** relación `ManyToOne` con User

### 2. Autenticación
* Implementar JWT usando `@nestjs/jwt`.
* Usar `AuthGuard` para proteger rutas.
* **Login simulado:** los estudiantes deben hacer seed con al menos un usuario freelancer, y desde `/auth/login` obtener el token usando email y password.

### 3. Controladores

#### a. PublicController (`/public`)
* **Ruta:** `GET /services`
* **Acceso:** No requiere token (Público).
* **Descripción:** Retorna todos los servicios disponibles con el nombre del proveedor (solo el nombre del usuario).
* **Campos mínimos a mostrar:** título, categoría, precio y nombre del freelancer.

#### b. ServicesController (`/services`)
* **Ruta:** `POST /services`
* **Acceso:** Solo usuarios autenticados pueden publicar servicios.
* **Requisito:** Requiere token Bearer en el header `Authorization`.
* **Detalle:** El `ownerId` (`providerId`) se obtiene directamente desde el token JWT, no del body.

### 4. Adicional
* Swagger activo y funcionando en `/api`.
* Usar DTOs para validación (ej: `CreateServiceDto` con validación de campos obligatorios).
* El proyecto debe correr localmente sin errores con `npm run start:dev`.

---

## Entregables
1. Proyecto NestJS completo (puede estar en GitHub o GitLab).
2. Video subido en YouTube o algún Drive con acceso público.
3. Entrega vía Moodle desde el enlace del parcial.

---

## Evaluación

| Tema | Puntos |
| :--- | :---: |
| Estructura base del proyecto NestJS | 1 |
| Implementación de entidades y relaciones con TypeORM | 2 |
| JWT y AuthGuard funcionando correctamente | 3 |
| Controladores protegidos y públicos | 2 |
| Uso de Swagger y DTOs | 1 |
| Funcionalidad y entrega correcta (instrucciones, claridad del código) | 1 |
| **Total** | **10** |