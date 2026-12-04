const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const db = new Database("datos.db");

app.use(express.json());
app.use(express.static("public"));
db.exec("CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, correo TEXT)");

app.post("/usuarios", (req, res) => {
    const { nombre, correo } = req.body;
    if (typeof nombre !== "string" || !nombre.trim()) {
        return res.status(400).json({ error: "El nombre es obligatorio" });
    }
    if (typeof correo !== "string" || !correo.trim()) {
        return res.status(400).json({ error: "El correo es obligatorio" });
    }

    try {
        const stmt = db.prepare("INSERT INTO usuarios (nombre, correo) VALUES (?, ?)");
        const info = stmt.run(nombre.trim(), correo.trim());

        res.status(201).json({
            id: info.lastInsertRowid,
            nombre: nombre.trim(),
            correo: correo.trim()
        });
    } catch (error) {
        console.error("No se pudo guardar el usuario:", error);
        res.status(500).json({ error: "No se pudo guardar el usuario" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});