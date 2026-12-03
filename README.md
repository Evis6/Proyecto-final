# Proyecto final - Listado de usuarios

Aplicacion web desarrollada con **React** y **Vite** para mostrar un listado de usuarios obtenidos desde una API local creada con Node.js. El proyecto forma parte del modulo de Desarrollo de Interfaces y sirve como ejemplo practico de comunicacion entre un frontend y un servidor HTTP.

## Descripcion

Al iniciar la aplicacion se muestra un boton con la opcion **Mostrar usuarios**. Cuando el usuario lo pulsa, el componente React realiza una peticion `GET` a la API local. Los datos recibidos se guardan en el estado y se representan mediante tarjetas que contienen el nombre completo, la fecha de nacimiento y la imagen de cada usuario.

## Temas trabajados

- **Componentes de React:** la interfaz esta dividida en componentes para el boton, la carga de datos, el listado y los usuarios.
- **Estado con `useState`:** se utiliza para almacenar el numero de peticiones activadas y la lista de usuarios.
- **Efectos con `useEffect`:** el componente cargador ejecuta la peticion a la API cuando se pulsa el boton.
- **Fetch API:** se realiza una solicitud HTTP al endpoint `http://localhost:3000/api/usuarios` y se controla el estado de la respuesta.
- **Renderizado de listas:** los usuarios se recorren con `map` y cada elemento utiliza un `id` como clave.
- **API HTTP con Node.js:** el servidor devuelve una respuesta JSON y admite solicitudes desde el navegador mediante cabeceras CORS.
- **Diseno con CSS:** se utiliza una interfaz clara y adaptable, con estilos para tarjetas, avatares, estados visuales y pantallas pequenas.
- **Vite:** herramienta empleada para iniciar el entorno de desarrollo y generar la version de produccion.

## Tecnologias

- React 19
- Vite
- JavaScript
- CSS
- Node.js
- API REST local

## Estructura principal

```text
src/
  App.jsx                         Estado principal y composicion de la interfaz
  App.css                         Estilos de la aplicacion
  componentes/
    BotonCargarUsuarios.jsx       Boton para iniciar la peticion
    CargadorUsuarios.jsx          Gestion de la llamada Fetch
    ListaUsuarios.jsx             Representacion de los usuarios
    Usuarios.jsx                  Variante basica del listado
  api_usuarios/
    api.js                        Servidor HTTP y datos de usuarios
```

## Requisitos

- Node.js
- npm

## Instalacion

Desde la carpeta principal del proyecto:

```bash
npm install
```

## Ejecucion

Es necesario iniciar la API y la interfaz en terminales independientes.

1. Iniciar el servidor de usuarios:

```bash
npm run api
```

La API quedara disponible en `http://localhost:3000/api/usuarios`.

2. Iniciar la aplicacion React:

```bash
npm run dev
```

Vite mostrara en la terminal la direccion local, normalmente `http://localhost:5173`.

## Funcionalidad

1. La aplicacion carga sin mostrar usuarios.
2. El usuario pulsa **Mostrar usuarios**.
3. React realiza una peticion a la API local.
4. El servidor responde con un array de usuarios en formato JSON.
5. Los datos se almacenan en el estado y se muestran en pantalla.