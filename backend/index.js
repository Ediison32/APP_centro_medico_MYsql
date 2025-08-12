// importaciones de configuracion 
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');


// importaciones generales 

const db = require('./db');
const app = express();
app.use(cors());
app.use(bodyParser.json());



//impotar funcion para agregar a la db 
const { uploadCentroMedico, uploadCitas,uploadPacientes, uploadMedicos  } = require('./helpers.js');
const { log } = require('node:console');







// fucion para activar los Csv

app.get('/Csv', (req, res)=>{
    try{
    
        uploadCentroMedico();
    
        uploadCitas();

        uploadPacientes();
        uploadMedicos();
        res.status(201).json({mensaje: "agregado correctamete  "})
    }catch{
        console.log("eroro ");
        
    }

})




// funcion para mostara la tabla completa usando join 
app.get('/tabla', (req, res) => {
    try {
        const sql = `
            SELECT 
                c.id_citas,
                ce.nombre AS centro_medico,
                m.nombre AS nombre_medico,
                m.apellido AS apellido_medico,
                p.nombrep AS nombre_paciente,
                p.apellido AS apellido_paciente,
                c.fecha_cita,
                c.tratamiento
            FROM citas c
            JOIN centro_medico ce ON c.id_centro = ce.id_centro
            JOIN medico m ON c.id_medico = m.id_medico
            JOIN paciente p ON c.id_paciente = p.id_paciente
        `;

        db.query(sql, (err, results) => {
            if (err) {
                console.error('Error ejecutando consulta:', err);
                return res.status(500).json({ error: 'Error obteniendo citas' });
            }
            res.json(results);
        });
    } catch (error) {
        console.error('Error general:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});



// funcion para traer cualquier tabla que yo quiera 

app.get('/consultaTabla/:table', (req, res) => {
    try {
        const table = req.params.table;  // aquí debe coincidir con la ruta
        console.log(table);
        
        const allowedTables = ['centro_medico', 'citas', 'paciente'];

        if (!allowedTables.includes(table)) {
            return res.status(400).json({ error: 'Tabla no permitida' });
        }

        const sql = `SELECT * FROM ${table} LIMIT 10`;

        db.query(sql, (err, response) => {
            if (err) {
                return res.status(500).json({ error: `Error obteniendo datos de ${table}` });
            }
            res.json(response);
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});



// mostar todas mis tablas de la base de datos show tables 

app.get('/showtables', (req, res) => {
    const sql = "SHOW TABLES";
    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Error al obtener tablas' });
        }

        // El nombre de la columna varía según el nombre de la BD
        // results = [{ 'Tables_in_mibasededatos': 'tabla1' }, ...]
        const tablas = results.map(row => Object.values(row)[0]);
        res.json(tablas);
    });
});




// corriendo servidor 

app.listen(3000, ()=>{
    console.log("server runing");
    
});
