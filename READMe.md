
## CENTRO MEDICO 

    Centro medico utiizando bases de datos

##  Tecnologías Utilizadas

**Lenguajes:**
- JavaScript
- HTML
- CSS

**Frameworks y Librerías:**
- Express.js
- Bootstrap
- dotenv (manejo de variables de entorno)
- MySQL2 (conexión a MySQL desde Node.js)

**Base de Datos:**
- MySQL

**Herramientas:**
- Git (control de versiones)
- GitHub (repositorio remoto)


##  Configuración del Proyecto

Este proyecto utiliza un archivo `.gitignore` para evitar subir al repositorio archivos y carpetas que no deben compartirse, como:
- **`node_modules/`** → dependencias instaladas
- **`.env`** → variables de entorno con credenciales y configuraciones privadas
- Archivos temporales de sistema o editor


##  Dependencias y Librerías

Para este proyecto necesitas tener instaladas las siguientes librerías y configuraciones:


  Lo primero que se ejecuta para tener el archivo `package.json` y poder instalar paquetes de JavaScript:  

            - npm init -y
    Instalar Express para el servidor
            - npm install express
    Instalar librerías para manejo de variables de entorno y base de datos MySQL
            - npm install mysql2 dotenv

            Esto permite conectar el proyecto a una base de datos MySQL y manejar configuraciones privadas desde un archivo .env.

    Habilitar CORS para permitir peticiones desde el frontend
            - npm install cors

    Instalar librería para manejo de archivos CSV
            - npm install csv-parser



----------------------------------uso de db resumen 




##  Uso y ejecucion 


## crear base de datos 

    CREATE DATABASE nombre_db

## creamos las tablas 

    CREATE TABLE centroM(
        Id_centro INT PRIMARY KEY AUTO_INCREMENT,
        nombre VARCHAR(50),
        apellido VARCHAR(50)
    )

## crear tablas con forie key 

   CREATE TABLE citas (
    id_citas INT PRIMARY KEY AUTO_INCREMENT,
    id_centro INT,  -- primero defines la columna
    CONSTRAINT fk_centro_cita 
        FOREIGN KEY (id_centro) 
        REFERENCES centro_medico(id_centro)
);

    create table citas(id_citas int primary key auto_increment,
     id_centro int, constraint fk_centro_cita foreign key(id_centro) references centro_medico(id_centro),
      id_medico int, constraint fk_medico_cita foreign key(id_medico) references medico(id_medico), 
      id_paciente int, constraint fk_paciente_cita foreign key(id_paciente) references paciente(id_paciente),
      fecha_cita date,
       tratamiento varchar(50));




///mostar tabla completa 
    ->     c.id_citas,
    ->     ce.nombre AS centro_medico,
    ->     m.nombre AS nombre_medico,
    ->     m.apellido AS apellido_medico,
    ->     p.nombrep AS nombre_paciente,
    ->     p.apellido AS apellido_paciente,
    ->     c.fecha_cita,
    ->     c.tratamiento
    -> FROM citas c
    -> JOIN centro_medico ce ON c.id_centro = ce.id_centro
    -> JOIN medico m ON c.id_medico = m.id_medico
    -> JOIN paciente p ON c.id_paciente = p.id_paciente;
+----------+--------------------+---------------+-----------------+-----------------+-------------------+------------+--------------------+
| id_citas | centro_medico      | nombre_medico | apellido_medico | nombre_paciente | apellido_paciente | fecha_cita | tratamiento        |
+----------+--------------------+---------------+-----------------+-----------------+-------------------+------------+--------------------+
|        1 | Centro Salud Norte | juan          | alvarez         | NULL            | Morales           | 2025-08-15 | Consulta general   |
|        4 | Centro Salud Norte | Jhon          | Rave            | NULL            | Herrera           | 2025-08-18 | Vacunación         |
|        2 | Hospital Central   | Jhon          | Rave            | NULL            | Ramírez           | 2025-08-16 | Chequeo médico     |
|        5 | Hospital Central   | juan          | alvarez         | NULL            | Suárez            | 2025-08-19 | Control de presión |
|        3 | Clínica del Sur    | maria         | cano            | NULL            | Martínez          | 2025-08-17 | Terapia física     |
+----------+--------------------+---------------+-----------------+-----------------+-------------------+------------+--------------------+