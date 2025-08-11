use music_store

db.createCollection("Albums")

db.Albums.insertOne( {
    "sku": "M202",
    "title": "Billy Jean",
    "artist": "Michael Jackson",
    "genre": "Rock",
    "release_year": 1980,
    "format": "Vinilo",
    "price": 120000,
    "stock": 12,
    "rating": 5.0,
    "tags": ["clasico", "coleccionable", "edicion especial"],
    "label": {
    "name": "Sebastian Records",
    "country": "Estados Unidos"
    }
})

db.Albums.insertOne({
    "sku": "M034",
    "title": "Tralalero Tralala",
    "artist": "Juan Diego Peneses",
    "genre": "Jazz",
    "release_year": 1980,
    "format": "Vinilo",
    "price": 120000,
    "stock": 15,
    "rating": 5.0,
    "tags": ["clasico", "coleccionable", "edicion especial"],
    "label": {
     "name": "Sebastian Records",
     "country": "Estados Unidos"
    }
})

db.Albums.insertOne({
    "sku": "M018",
    "title": "Tung Tung Sahur",
    "artist": "Kevin Amorocho",
    "genre": "Moderno",
    "release_year": 2025,
    "format": "Vinilo",
    "price": 120000,
    "stock": 15,
    "rating": 5.0,
    "tags": ["clasico", "coleccionable", "edicion especial"],
    "label": {
     "name": "Sebastian Records",
     "country": "Colombia"
    }
})

db.Albums.insertOne({
    "sku": "M059",
    "title": "Amorfoda",
    "artist": "Bad Bunny",
    "genre": "Trap",
    "release_year": 2018,
    "format": "Vinilo",
    "price": 120000,
    "stock": 15,
    "rating": 5.0,
    "tags": ["clasico", "coleccionable", "edicion especial", "oferta"],
    "label": {
     "name": "Sebastian Records",
     "country": "Colombia"
    }
})

db.Albums.insertOne({
    "sku": "M012",
    "title": "Amorfoda",
    "artist": "Bad Bunny",
    "genre": "Trap",
    "release_year": 2018,
    "format": "Vinilo",
    "price": 120000,
    "stock": 15,
    "rating": 5.0,
    "tags": ["clasico", "coleccionable", "edicion especial", "nuevo", "popular"],
    "label": {
     "name": "Sebastian Records",
     "country": "Colombia"
    }
})

db.Albums.insertOne({
    "sku": "M025",
    "title": "Cinderella",
    "artist": "Romeo Santos",
    "genre": "Bachata",
    "release_year": 2025,
    "format": "Vinilo",
    "price": 120000,
    "stock": 15,
    "rating": 5.0,
    "tags": ["clasico", "coleccionable", "edicion especial", "descuento", "outlet"],
    "label": {
     "name": "Sebastian Records",
     "country": "Colombia"
    }
})

db.Albums.insertOne({
    "sku": "M120",
    "title": "Thriller",
    "artist": "Michael Jackson",
    "genre": "Rock",
    "release_year": 1960,
    "format": "Vinilo",
    "price": 80000,
    "stock": 15,
    "rating": 5.0,
    "tags": ["clasico", "coleccionable", "edicion especial"],
    "label": {
     "name": "Sebastian Records",
     "country": "Colombia"
    }
})

db.Albums.insertOne({
    "sku": "M652",
    "title": "Kenworth Plateada",
    "artist": "Mikel Gomez",
    "genre": "Corrido",
    "release_year": 2005,
    "format": "Vinilo",
    "price": 80000,
    "stock": 15,
    "rating": 5.0,
    "tags": ["clasico", "coleccionable", "edicion especial"],
    "label": {
     "name": "Discografica Sebas",
     "country": "Colombia"
    }
})

db.Albums.insertOne({
    "sku": "M214",
    "title": "El Cachon",
    "artist": "Mikel Gomez",
    "genre": "Corrido",
    "release_year": 2025,
    "format": "Vinilo",
    "price": 80000,
    "stock": 15,
    "rating": 5.0,
    "tags": ["clasico", "coleccionable", "edicion especial"],
    "label": {
     "name": "Discografica Sebas",
     "country": "Colombia"
    }
})

db.Albums.insertOne({
    "sku": "M043",
    "title": "Bohemio",
    "artist": "Juan Tovar",
    "genre": "Corrido",
    "release_year": 2025,
    "format": "Vinilo",
    "price": 80000,
    "stock": 15,
    "rating": 5.0,
    "tags": ["clasico", "coleccionable", "edicion especial"],
    "label": {
     "name": "Discografica Sebas",
     "country": "Colombia"
    }
})

db.Albums.insertOne({
    "sku": "M022",
    "title": "Toma Trago",
    "artist": "Daniel Vinasco",
    "genre": "Corrido",
    "release_year": 2025,
    "format": "Vinilo",
    "price": 80000,
    "stock": 15,
    "rating": 5.0,
    "tags": ["clasico", "coleccionable", "edicion especial"],
    "label": {
     "name": "Discografica Sebas",
     "country": "Colombia"
    }
})

///Punto 3:

db.Albums.updateMany({}, { $set: { available: true, origin: "Importado" } });

///Punto 4:
db.Albums.updateOne({ sku: "M034" }, { $set: { stock: 15 } });
db.Albums.updateOne({ sku: "M018" }, { $set: { "label.country": "Colombia" } });
db.Albums.updateOne({ sku: "M059" }, { $set: { "tags": ["oferta"] } });
db.Albums.updateOne({ sku: "M012" }, { $set: { "tags": ["nuevo", "popular"] } });
db.Albums.updateOne({ sku: "M025" }, { $set: { "tags": ["descuento", "outlet"] } });
db.Albums.updateOne({ title: "Thriller" }, { $set: { "price": 80000 } });

///Punto 5:
db.Albums.updateMany({}, { $rename: { "origin": "import_type" } });

///Punto 6:
db.Albums.updateMany({ "label.country": "Colombia" }, { $set: { import_type: "Nacional" } });

///Punto 7
db.Albums.find({ "genre": "Jazz" });
db.Albums.find({ price: { $gte: 50000 } });
db.Albums.find({ "genre": { $ne: "Rock" } });
db.Albums.find({ rating: { $gte: 4.5 } }, { sku: 1, title: 1, tags: 1 });
db.Albums.find({ stock: { $lt: 5 } }, { sku: 1, title: 1, price: 1 });

///Punto 8: 

db.Albums.updateMany({}, { $unset: { available: "" } });

///Punto 9: 

db.Albums.updateOne({ sku: "M025" }, { $pull: { tags: "descuento" } });

///Punto 10:

db.Albums.updateOne({ sku: "M012" }, { $pullAll: { tags: ["nuevo", "popular"] } });

///Punto 11:

db.Albums.deleteOne({ sku: "M043" });

///Punto 12:

db.Albums.deleteMany({ "stock": 0 });


