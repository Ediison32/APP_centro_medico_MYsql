
// importaciones para el csv

// import fs from 'fs';
// import path from 'path';
// import csv from 'csv-parser';
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const db = require('./db');


// fucion para agregar centro medico 
const uploadCentroMedico = () => {
    try{
        const result = [];
        const filePath = path.join(process.cwd(), './csv/centro_medico.csv'); // oe cambie la ruta 
        //const filePath = Path.join(__dirname, 'mi archivo.csv');
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                result.push(row);
            })
            .on('end', () => {
                // recuerde que tengo que cambiar la mediaquery cons las variables 
                console.log(`Leídas ${result.length} filas del CSV`);
                result.forEach((vari) => {
                    const query = `INSERT INTO centro_medico (id_centro,nombre,apellido) VALUES (?, ?, ?)`; // cambiar puntero tabla 

                    const values = [
                        vari.id_centro,
                        vari.nombre,
                        vari.apellido
                    ];

                    db.query(query, values, (err, res) => {
                        if (err) {
                            console.error("Error al insertar:", err);
                        } else {
                            console.log(`TTABLA insertada : ${res.insertId}`);
                        }
                    });
                });
            });


    }catch(erro){
        console.error("error al cargar informaicon ", erro);
        
    }
    
};


// fucion para gregar a la db table citas 
const uploadCitas = () => {
    try{
        const result = [];
        const filePath = path.join(process.cwd(), './csv/citas.csv'); // Ruta del CSV
        //const filePath = Path.join(__dirname, 'mi archivo.csv');
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                result.push(row);
            })
            .on('end', () => {
                console.log(`Leídas ${result.length} filas del CSV`);
                result.forEach((cita) => {
                    const query = `INSERT INTO citas (id_citas, id_centro, id_medico, id_paciente, fecha_cita, tratamiento) VALUES (?, ?, ?, ?, ?, ?)`;

                    const values = [
                        cita.id_citas,
                        cita.id_centro,
                        cita.id_medico,
                        cita.id_paciente,
                        cita.fecha_cita,
                        cita.tratamiento
                    ];

                    db.query(query, values, (err, res) => {
                        if (err) {
                            console.error("Error al insertar:", err);
                        } else {
                            console.log(`Cita insertada con ID: ${res.insertId}`);
                        }
                    });
                });
            });


    }catch(erro){
        console.error("error al cargar informaicon ", erro);
        
    }
    
};


// funcion para agregar pacientes.csv

const uploadPacientes = () => {
    try{
        const result = [];
        const filePath = path.join(process.cwd(), './csv/pacientes.csv'); // Ruta del CSV
        //const filePath = Path.join(__dirname, 'mi archivo.csv');
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                result.push(row);
            })
            .on('end', () => {
                console.log(`Leídas ${result.length} filas del CSV`);
                result.forEach((vari) => {
                    const query = `INSERT INTO paciente (id_paciente, nombrep, apellido) VALUES (?, ?, ?)`;

                    const values = [
                        vari.id_paciente,
                        vari.nombrep,
                        vari.apellido
                        
                    ];

                    db.query(query, values, (err, res) => {
                        if (err) {
                            console.error("Error al insertar:", err);
                        } else {
                            console.log(`Cita insertada con ID: ${res.insertId}`);
                        }
                    });
                });
            });


    }catch(erro){
        console.error("error al cargar informaicon ", erro);
        
    }
    
};

// funcion para agregar medicos 
const uploadMedicos = () => {
    try{
        const result = [];
        const filePath = path.join(process.cwd(), './csv/medicos.csv'); // Ruta del CSV
        //const filePath = Path.join(__dirname, 'mi archivo.csv');
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                result.push(row);
            })
            .on('end', () => {
                console.log(`Leídas ${result.length} filas del CSV`);
                result.forEach((vari) => {
                    const query = `INSERT INTO medico (id_medico, nombre, apellido) VALUES (?, ?, ?)`;

                    const values = [
                        vari.id_medico,
                        vari.nombre,
                        vari.apellido
                        
                    ];

                    db.query(query, values, (err, res) => {
                        if (err) {
                            console.error("Error al insertar:", err);
                        } else {
                            console.log(`Cita insertada con ID: ${res.insertId}`);
                        }
                    });
                });
            });


    }catch(erro){
        console.error("error al cargar informaicon ", erro);
        
    }
    
};
module.exports = { uploadCentroMedico, uploadCitas,  uploadPacientes, uploadMedicos };


// -------------------------+
// | Tables_in_centro_medico |
// +-------------------------+
// | centro_medico           |
// | citas                   |
// | medico                  |
// | paciente                |