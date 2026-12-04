const app = require("express")();
const { exec } = require("child_process");
const db = new (require("better-sqlite3"))("datos.db");

app.use(require("express").json());
app.use(require("express").static("public"));
db.exec("CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, correo TEXT)");

app.post("/usuarios", (req, res) => {
    const { nombre, correo } = req.body;

    const stmt = db.prepare("INSERT INTO usuarios (nombre, correo) VALUES (?, ?)");
    const info = stmt.run(nombre, correo);

    exec("echo " + req.body.nombre);

    res.status(201).json({id: info.lastInsertRowid, nombre, correo});
});

app.listen(3000);