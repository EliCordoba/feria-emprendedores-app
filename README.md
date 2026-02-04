# Feria de Emprendedores 📱

Aplicación móvil desarrollada en **React Native con Expo** como proyecto final del curso Desarrollo de Aplicaciones.

## 📌 Descripción
La aplicación permite visualizar una lista de emprendedores, acceder al detalle de cada uno y asociar una imagen tomada con la cámara del dispositivo.

Funciona tanto **online como offline**, utilizando **Firebase Realtime Database** como fuente remota de datos y **SQLite** como persistencia local.

## 🎯 Objetivo
Integrar los conceptos vistos durante el curso:
- Navegación
- Manejo de estado
- Persistencia de datos
- Uso de interfaces del dispositivo
- Sincronización offline

## 🧠 Tecnologías utilizadas
- React Native
- Expo
- Redux Toolkit
- React Navigation
- Firebase Realtime Database
- SQLite
- Expo Image Picker (Cámara)

## 🔄 Funcionamiento offline
- La app consulta primero los datos almacenados en SQLite.
- Si no existen datos locales, los obtiene desde Firebase.
- Los datos se guardan localmente para su uso sin conexión.
- Las imágenes tomadas se guardan y persisten en el dispositivo.

## 📸 Interfaz del dispositivo
- Uso de la **cámara** del dispositivo para tomar imágenes.
- Solicitud de permisos correspondientes.

## 🧭 Navegación
- **Home:** listado de emprendedores.
- **Detalle:** información del emprendedor y carga de imagen.

## ▶️ Ejecución del proyecto
```bash
npm install
npx expo start
