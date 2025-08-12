// POST - Agregar registro
async function addRecord(tableName, record) {
    try {
        const res = await fetch(`http://localhost:3000/add/${tableName}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record)
        });
        const data = await res.json();
        console.log(data);
    } catch (err) {
        console.error(err);
    }
}

// PUT - Actualizar registro
async function updateRecord(tableName, id, updatedData) {
    try {
        const res = await fetch(`http://localhost:3000/update/${tableName}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        });
        const data = await res.json();
        console.log(data);
    } catch (err) {
        console.error(err);
    }
}

// DELETE - Eliminar registro
async function deleteRecord(tableName, id) {
    try {
        const res = await fetch(`http://localhost:3000/delete/${tableName}/${id}`, {
            method: 'DELETE'
        });
        const data = await res.json();
        console.log(data);
    } catch (err) {
        console.error(err);
    }
}