# 📀 Music Store - MongoDB Project

This project simulates the database of a **music store** specialized in **vinyl records and CDs**, designed for both collectors and music enthusiasts.  
The catalog includes albums from **rock, jazz, trap, bachata, corridos, and modern music**, with detailed information for each product.

## 📂 Project Structure

- **`data_music.json`** → Contains the initial inventory data in JSON format.  
- **`comandos.js`** → Script with MongoDB commands for:
  - Creating the `Albums` collection.
  - Inserting multiple documents.
  - Updating fields (tags, prices, stock, etc.).
  - Running queries with filters (by genre, price, rating, stock).
  - Deleting documents.

## 🛠️ Requirements

- **MongoDB** installed on your system.  
- Access to the **MongoDB shell** (`mongosh`).  

## 🚀 How to Use

1. Clone or download this repository.  
2. Import the initial dataset:
   ```bash
   mongoimport --db music_store --collection Albums --file data_music.json --jsonArray
