// crud.js
const db = require('./db'); // conexión a MySQL

function getAll(table) {
    return (req, res) => {
        const sql = `SELECT * FROM ?? LIMIT 10`;
        db.query(sql, [table], (err, results) => {
            if (err) {
                return res.status(500).json({ error: `Error al obtener datos de ${table}` });
            }
            res.json(results);
        });
    };
}

function getById(table, idField) {
    return (req, res) => {
        const sql = `SELECT * FROM ?? WHERE ?? = ?`;
        db.query(sql, [table, idField, req.params.id], (err, results) => {
            if (err) {
                return res.status(500).json({ error: `Error al obtener registro de ${table}` });
            }
            res.json(results[0]);
        });
    };
}

function create(table) {
    return (req, res) => {
        const sql = `INSERT INTO ?? SET ?`;
        db.query(sql, [table, req.body], (err, result) => {
            if (err) {
                return res.status(500).json({ error: `Error al insertar en ${table}` });
            }
            res.json({ id: result.insertId, ...req.body });
        });
    };
}

function update(table, idField) {
    return (req, res) => {
        const sql = `UPDATE ?? SET ? WHERE ?? = ?`;
        db.query(sql, [table, req.body, idField, req.params.id], (err) => {
            if (err) {
                return res.status(500).json({ error: `Error al actualizar en ${table}` });
            }
            res.json({ id: req.params.id, ...req.body });
        });
    };
}

function remove(table, idField) {
    return (req, res) => {
        const sql = `DELETE FROM ?? WHERE ?? = ?`;
        db.query(sql, [table, idField, req.params.id], (err) => {
            if (err) {
                return res.status(500).json({ error: `Error al eliminar en ${table}` });
            }
            res.json({ message: `${table} eliminado correctamente` });
        });
    };
}

module.exports = { getAll, getById, create, update, remove };
