# API2 - La Matera Frontend

Frontend desarrollado en React para consumir la API REST del proyecto "La Matera".

Proyecto realizado como práctica de Programación IV utilizando React y Spring Boot.

---

## Tecnologías utilizadas

* React
* Vite
* React Router DOM
* Axios
* JavaScript
* CSS

---

## Descripción

La aplicación permite gestionar:

✔ Productos

✔ Categorías

✔ Clientes

✔ Pedidos

✔ Dashboard de estadísticas

Toda la información es consumida desde la API REST desarrollada en Spring Boot.

---

## Funcionalidades

### Dashboard

Visualización de:

* Cantidad de productos
* Cantidad de clientes
* Cantidad de pedidos
* Total de ventas

### Productos

* Listar productos
* Crear productos
* Editar productos
* Eliminar productos

### Categorías

* Listar categorías
* Crear categorías
* Editar categorías
* Eliminar categorías

### Clientes

* Listar clientes
* Crear clientes
* Editar clientes
* Eliminar clientes

### Pedidos

* Listar pedidos
* Crear pedidos
* Editar pedidos
* Eliminar pedidos

---

## Estructura del proyecto

```text
src/

components/
pages/
services/

App.jsx
main.jsx
```

---

## Servicios

La aplicación consume los siguientes endpoints:

```text
GET /productos
POST /productos
PUT /productos/{id}
DELETE /productos/{id}

GET /categorias
POST /categorias
PUT /categorias/{id}
DELETE /categorias/{id}

GET /clientes
POST /clientes
PUT /clientes/{id}
DELETE /clientes/{id}

GET /pedidos
POST /pedidos
PUT /pedidos/{id}
DELETE /pedidos/{id}
```

---

## Instalación

Instalar dependencias:

```bash
npm install
```

---

## Ejecutar proyecto

```bash
npm run dev
```

La aplicación se ejecutará en:

```text
http://localhost:5173
```

---

## Configuración

Verificar que el Backend Spring Boot esté ejecutándose en:

```text
http://localhost:8080
```

Los servicios Axios utilizan dicha URL para consumir la API.

---

## Backend relacionado

Repositorio Backend:

https://github.com/Marcos-MEG-H44/API2-lamatera

---

## Autor

Marcos Godoy

Tecnicatura en Programación

Programación IV

---

## Estado del proyecto

✔ CRUD completo

✔ React

✔ Vite

✔ Axios

✔ Dashboard

✔ Integración con Spring Boot

✔ GitHub

Estado: TERMINADO
