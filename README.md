# 📀 Music Store - MongoDB Project

Este proyecto simula la base de datos de una tienda de música especializada en **discos de vinilo y CDs**, pensada tanto para coleccionistas como para amantes de la música en general.  
El catálogo incluye álbumes de **rock, jazz, trap, bachata, corridos y música moderna**, con información detallada de cada producto.

## 📂 Estructura del proyecto

- **`data_music.json`** → Contiene los datos iniciales del inventario en formato JSON.  
- **`comandos.js`** → Script con las instrucciones MongoDB para:
  - Crear la colección `Albums`.
  - Insertar múltiples documentos.
  - Realizar actualizaciones (campos, etiquetas, precios, stock, etc.).
  - Consultas con filtros (por género, precio, rating, stock).
  - Eliminación de documentos.

## 🛠️ Requisitos

- Tener **MongoDB** instalado en tu equipo.  
- Tener acceso a la **shell de MongoDB** (`mongosh`).  

## 🚀 Instrucciones de uso

1. Clonar o descargar este repositorio.  
2. Importar los datos iniciales:
   ```bash
   mongoimport --db music_store --collection Albums --file data_music.json --jsonArray
