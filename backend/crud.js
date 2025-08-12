// GET - Consultar datos
app.get('/consultaTabla/:table', (req, res) => {
    const table = req.params.table;

    if (!allowedTables.includes(table)) {
        return res.status(400).json({ error: 'Tabla no permitida' });
    }

    const sql = `SELECT * FROM ${table} LIMIT 10`;
    db.query(sql, (err, response) => {
        if (err) return res.status(500).json({ error: `Error obteniendo datos de ${table}` });
        res.json(response);
    });
});

// POST - Insertar datos
app.post('/add/:table', (req, res) => {
    const table = req.params.table;
    const data = req.body; // Debe venir como JSON

    if (!allowedTables.includes(table)) {
        return res.status(400).json({ error: 'Tabla no permitida' });
    }

    const sql = `INSERT INTO ${table} SET ?`;
    db.query(sql, data, (err, result) => {
        if (err) return res.status(500).json({ error: `Error insertando en ${table}` });
        res.json({ message: 'Registro agregado', id: result.insertId });
    });
});

// PUT - Actualizar datos
app.put('/update/:table/:id', (req, res) => {
    const table = req.params.table;
    const id = req.params.id;
    const data = req.body;

    if (!allowedTables.includes(table)) {
        return res.status(400).json({ error: 'Tabla no permitida' });
    }

    const sql = `UPDATE ${table} SET ? WHERE id = ?`;
    db.query(sql, [data, id], (err, result) => {
        if (err) return res.status(500).json({ error: `Error actualizando en ${table}` });
        res.json({ message: 'Registro actualizado' });
    });
});

// DELETE - Eliminar datos
app.delete('/delete/:table/:id', (req, res) => {
    const table = req.params.table;
    const id = req.params.id;

    if (!allowedTables.includes(table)) {
        return res.status(400).json({ error: 'Tabla no permitida' });
    }

    const sql = `DELETE FROM ${table} WHERE id = ?`;
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: `Error eliminando de ${table}` });
        res.json({ message: 'Registro eliminado' });
    });
});
