

// agregar los csv

const btnCsv = document.getElementById('btn');
const btnTable = document.getElementById('btntable');
const btnShow = document.getElementById('btnShow');



//mostrar todas las tables en my sql 
document.addEventListener("DOMContentLoaded", () => {
    btnShow.addEventListener("click", async () => {
        console.log("Hizo click para mostrar tablas");

        try {
            const response = await fetch("http://localhost:3000/showtables");

            if (!response.ok) {
                console.error("Ocurrió un error al mostrar las tablas");
                return;
            }

            const tablas = await response.json();
            console.log("Tablas en la BD:", tablas);

            const contenedorBotones = document.getElementById("contenedor-tablas");
            contenedorBotones.innerHTML = ""; // Limpia el contenido previo

            // Creamos un contenedor de fila centrada
            const fila = document.createElement("div");
            fila.classList.add("d-flex", "justify-content-center", "flex-wrap", "gap-3", "mt-3");

            tablas.forEach((tabla) => {
                const boton = document.createElement("button");
                boton.textContent = tabla;
                boton.id = `btn-${tabla}`;
                boton.classList.add("btn", "btn-primary");

                boton.addEventListener("click", () => {
                    console.log(`Clic en la tabla: ${tabla}`);
                    getTable(tabla);
                    alertify.success(`Seleccionaste la tabla: ${tabla}`);
                });

                fila.appendChild(boton);
            });

            contenedorBotones.appendChild(fila);

        } catch (error) {
            console.log("Error: ", error);
        }
    });
});





// agregar al csv 
btnCsv.addEventListener("click", async (e)=>{
    console.log("hizo click a pedir que se agregue el cvs ");
    try{
        const response = await fetch("http://localhost:3000/Csv")
        if (!response.ok) {
            console.error("Ocurrió un error al mostrar");
            return;
        }

        if(response.status){
            alertify.message('ADD whit exit');
        }
    }catch(error){
        console.log("error ", error);
        
    }
});


// muestro la tabla completa por medio de un botton ojo tocamodificar los join a necesidad 
btnTable.addEventListener("click", async () => {
    try {
        const response = await fetch("http://localhost:3000/tabla");
        if (!response.ok) throw new Error("Error al obtener la tabla");

        const data = await response.json();
        renderTable(data, "tabla-container"); // "tabla-container" es el id de un div donde irá la tabla
        
        
        alertify.message('Tabla cargada con éxito');
    } catch (error) {
        console.error("Error:", error);
    }
});

//---- funcion para crear tablas solas sin necesidad de datos 


function renderTable(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`No se encontró el contenedor con id "${containerId}"`);
        return;
    }

    if (!Array.isArray(data) || data.length === 0) {
        container.innerHTML = "<p>No hay datos para mostrar</p>";
        return;
    }

    // Crear la tabla
    let table = document.createElement("table");
    table.classList.add("table", "table-striped", "table-bordered");

    // Crear encabezados dinámicos
    let thead = document.createElement("thead");
    let headerRow = document.createElement("tr");
    Object.keys(data[0]).forEach(key => {
        let th = document.createElement("th");
        th.textContent = key;
        headerRow.appendChild(th);
    });

    // Columna para acciones
    let thActions = document.createElement("th");
    thActions.textContent = "Acciones";
    headerRow.appendChild(thActions);

    thead.appendChild(headerRow);

    // Crear cuerpo de tabla
    let tbody = document.createElement("tbody");
    data.forEach((row, index) => {
        let tr = document.createElement("tr");

        // Celdas con datos
        Object.values(row).forEach(value => {
            let td = document.createElement("td");
            td.textContent = value ?? "";
            tr.appendChild(td);
        });

        // Celda con botones
        let tdActions = document.createElement("td");
        tdActions.innerHTML = `
            <button type="button" class="btn btn-primary me-2 btnUpdate" data-id="${index}" data-bs-toggle="modal" data-bs-target="#staticBackdrop">Update</button>
            <button type="button" class="btn btn-danger btnDelete" data-id="${index}">Delete</button>
        `;
        tr.appendChild(tdActions);

        tbody.appendChild(tr);
    });

    // Unir partes y renderizar
    table.appendChild(thead);
    table.appendChild(tbody);
    container.innerHTML = "";
    container.appendChild(table);
}

// -------

// ESTA FUNCION ME PERMITE ENVIAR LA TABLA QUE YO QUIERA INVOCADA 


async function getTable(tableName) {
    try {
        const res = await fetch(`http://localhost:3000/consultaTabla/${tableName}`);
        const data = await res.json();
        console.log(data);
        // invoco una tabla 
        renderTable(data, "tabla-container");
    } catch (err) {
        console.error(err);
    }
}



// Ejemplo de uso:



































// esta de abajo no la uso solo refe 
async function cargarTabla(tabla) {
    try {
        const response = await fetch(`http://localhost:3000/api/${tabla}`);

        if (!response.ok) {
            console.error("Ocurrió un error al mostrar");
            return;
        }

        const data = await response.json();
        console.log(data);

        const tableBody = document.querySelector('#table-body'); // tbody en HTML
        tableBody.innerHTML = ''; // limpiar tabla

        if (data.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="10">No hay registros</td></tr>`;
            return;
        }

        data.forEach(row => {
            let fila = `<tr>`;
            Object.values(row).forEach(value => {
                fila += `<td>${value}</td>`;
            });
            fila += `
                <td>
                    <button type="button" class="btn btn-primary me-2" data-bs-toggle="modal" data-bs-target="#staticBackdrop">Update</button>
                    <button type="button" class="btn btn-danger">Delete</button>
                </td>
            `;
            fila += `</tr>`;
            tableBody.innerHTML += fila;
        });

    } catch (err) {
        console.error("Error cargando datos", err);
    }
}