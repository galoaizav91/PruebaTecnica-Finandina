/*
 * Archivo: script.js
 * Proyecto: PruebaTecnica-IngenieriaDatos
 * Autor: Gustavo Loaiza
 * Descripcion: Gestiona la navegacion del menu, contiene las respuestas y la logica.
*/

// =================================================================
// DATOS DE ENTRADA PARA ALGORITMO (PARTE 1.5)
// =================================================================
var V_Empleado = ["Andrés León", "Gloria Ricardo", "Liliana Ramos", "Jairo Perez", "Enrique Rincón"];
var V_Salario = [4200, 2600, 4000, 1200, 1600];
var V_Area = ["Mercadeo", "Mercadeo", "Producción", "Tecnología", "Tecnología"];

// =================================================================
// RESPUESTAS Y CONTENIDOS ESTRUCTURADOS
// =================================================================

var RESPUESTAS = {
    "Parte 1": [
        {
            titulo: "1.1: SQL - Promedio de Salario (Áreas con < 10 empleados)",
            pregunta: "Según el esquema entidad relación anterior escriba una consulta SQL que seleccione el área, el cargo y el promedio de salario ganado por cada cargo, sólo para las áreas en donde hay menos de 10 empleados.",
            respuesta: `
                <div class="codigo-box">
                    SELECT
                        A.Area,
                        C.Cargo,
                        AVG(E.Salario) AS Promedio_Salario
                    FROM
                        Empleado E
                    INNER JOIN
                        Area A ON E.Id_Area = A.Id_Area
                    INNER JOIN
                        Cargo C ON E.Id_Cargo = C.Id_Cargo
                    WHERE
                        E.Id_Area IN (
                            SELECT
                                Id_Area
                            FROM
                                Empleado
                            GROUP BY
                                Id_Area
                            HAVING
                                COUNT(Id_Empleado) < 10
                        )
                    GROUP BY
                        A.Area,
                        C.Cargo;
                </div>
                <p class="justificacion"><strong>Justificación:</strong> Se utiliza la cláusula <code>HAVING</code> en la subconsulta para filtrar los grupos (áreas) basado en la agregación (conteo de empleados), antes de calcular el promedio por cargo.</p>
            `
        },
        {
            titulo: "1.2: SQL - Historia de Cargos Ocupados",
            pregunta: "Escriba una consulta SQL que muestre la historia de cargos ocupados por cada empleado.",
            respuesta: `
                <div class="codigo-box">
                    SELECT
                        E.Nombres,
                        E.Apellidos,
                        CA.Cargo,
                        AR.Area,
                        H.Fecha_Inicio,
                        H.Fecha_Fin
                    FROM
                        Historia_Cargo H
                    INNER JOIN
                        Empleado E ON H.Id_Empleado = E.Id_Empleado
                    INNER JOIN
                        Cargo CA ON H.Id_Cargo = CA.Id_Cargo
                    INNER JOIN
                        Area AR ON H.Id_Area = AR.Id_Area
                    ORDER BY
                        E.Apellidos, H.Fecha_Inicio;
                </div>
                <p class="justificacion"><strong>Justificación:</strong> Se unen las tablas de dimensiones (Empleado, Cargo, Area) con la tabla de hechos históricos (Historia_Cargo) para obtener el contexto completo de cada periodo laboral.</p>
            `
        },
        {
            titulo: "1.3: Pseudocódigo - Porcentaje de Participación Salarial",
            pregunta: "Escriba un algoritmo en pseudocódigo (no query) que muestre los empleados, el salario que ganan y su porcentaje de participación respecto al salario total del área.",
            respuesta: `
                <div class="codigo-box">
                    FUNCION CalcularParticipacionSalarial(V_Empleado, V_Salario, V_Area):

                        // Inicializar mapa de agregacion
                        MAPA_SALARIO_TOTAL_AREA = nuevo Mapa

                        // Primer Recorrido: Agregacion de salario total por area
                        PARA i DESDE 1 HASTA LONGITUD(V_Salario):
                            AREA_ACTUAL = V_Area[i]
                            SALARIO_ACTUAL = V_Salario[i]
                            MAPA_SALARIO_TOTAL_AREA[AREA_ACTUAL] = MAPA_SALARIO_TOTAL_AREA[AREA_ACTUAL] + SALARIO_ACTUAL
                        FIN PARA

                        // Segundo Recorrido: Cálculo de la proporción y salida de datos
                        IMPRIMIR ENCABEZADO
                        PARA i DESDE 1 HASTA LONGITUD(V_Salario):
                            SALARIO = V_Salario[i]
                            AREA = V_Area[i]
                            SALARIO_TOTAL_AREA = MAPA_SALARIO_TOTAL_AREA[AREA]

                            PORCENTAJE = (SALARIO / SALARIO_TOTAL_AREA) * 100

                            IMPRIMIR V_Empleado[i], V_Salario[i], V_Area[i], FORMATO_DECIMAL(PORCENTAJE, 2), "%"
                        FIN PARA

                    FIN FUNCION
                </div>
                <p class="justificacion"><strong>Justificación:</strong> El algoritmo se basa en una doble pasada (agregación y cálculo) para optimizar el rendimiento y evitar cálculos repetidos.</p>
            `
        },
        {
            titulo: "1.4: SQL - Porcentaje de Participación (Función de Ventana)",
            pregunta: "Escriba un query que realice lo mismo que lo solicitado en el punto anterior sobre el esquema entidad relación presentado.",
            respuesta: `
                <div class="codigo-box">
                    SELECT
                        E.Nombres,
                        E.Apellidos,
                        A.Area,
                        E.Salario,
                        SUM(E.Salario) OVER (PARTITION BY A.Id_Area) AS Salario_Total_Area,
                        (E.Salario * 100.0 / SUM(E.Salario) OVER (PARTITION BY A.Id_Area)) AS Porc_Participacion_Area
                    FROM
                        Empleado E
                    INNER JOIN
                        Area A ON E.Id_Area = A.Id_Area
                    ORDER BY
                        A.Area, E.Salario DESC;
                </div>
                <p class="justificacion"><strong>Justificación:</strong> Se utiliza la Función de Ventana <code>SUM() OVER (PARTITION BY A.Id_Area)</code>. Esta función calcula la suma total del área sin agrupar, lo que permite calcular el porcentaje individual en una única sentencia eficiente.</p>
            `
        },
        {
            titulo: "1.5: Mini-Aplicación Web (Demostración de 1.3)",
            pregunta: "Demostración de la funcionalidad del algoritmo del punto 1.3 usando una aplicación interactiva.",
            respuesta: `
                <div class="nota-importante">
                    <strong>Demostración:</strong> Esta sección ejecuta la implementación en JavaScript (similar al pseudocódigo 1.3), demostrando la lógica del análisis de proporción salarial.
                </div>
                <div id="app-participacion">
                    <h3>Datos de Entrada</h3>
                    <pre id="input-data-display"></pre>
                    <button class="menu-btn" style="background-color: #28a745;" onclick="calcularYMostrarParticipacionApp()">Ejecutar Algoritmo</button>
                    <h3>Resultados</h3>
                    <table id="results-table">
                        <thead>
                            <tr>
                                <th>Empleado</th>
                                <th>Área</th>
                                <th>Salario</th>
                                <th>Salario Total del Área</th>
                                <th>% Participación</th>
                            </tr>
                        </thead>
                        <tbody>
                            </tbody>
                    </table>
                </div>
            `
        }
    ],
    "Parte 2": [
        {
            titulo: "2.1: Modelo de Datos Sugerido (Esquema Estrella)",
            pregunta: "Diseñe el modelo de datos sugerido para la bodega (DW) que resuelva las preguntas de negocio.",
            respuesta: `
                <h3>Modelo: Esquema Estrella Centrado en Historial Laboral</h3>
                <p>Se propone un <strong>Esquema Estrella</strong> con la granularidad enfocada en el periodo de tiempo que un empleado estuvo en un cargo/área específico. Este modelo optimiza el rendimiento para consultas de BI históricas.</p>
                
                <table id="model-table">
                    <thead>
                        <tr><th>Tabla</th><th>Tipo</th><th>Propósito</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>FACT\_HISTORIAL\_LABORAL</strong></td><td>Hechos</td><td>Salario y Tiempo devengado por empleado, cargo y país.</td></tr>
                        <tr><td><strong>DIM\_EMPLEADO</strong></td><td>Dimensión</td><td>Contexto del empleado. Gestiona cambios con SCD Tipo 2.</td></tr>
                        <tr><td><strong>DIM\_CARGO</strong></td><td>Dimensión</td><td>Contexto del Cargo.</td></tr>
                        <tr><td><strong>DIM\_GEOGRAFIA</strong></td><td>Dimensión</td><td>Contexto geográfico (País, Ciudad).</td></tr>
                        <tr><td><strong>DIM\_TIEMPO</strong></td><td>Dimensión</td><td>Contexto temporal (Día, Mes, Año).</td></tr>
                    </tbody>
                </table>
            `
        },
        {
            titulo: "2.2: Proceso de ETL para la FACT TABLE (Pseudocódigo)",
            pregunta: "Realice el proceso de ETL de la FACT TABLE del modelo diseñado. Escriba el programa en pseudocódigo que realizaría el proceso.",
            respuesta: `
                <div class="codigo-box">
                    FUNCION ETL_CargarHistorialLaboral():

                        // 1. EXTRAER datos de las fuentes OLTP
                        DATOS_FUENTE = CONSULTAR_SQL("SELECT H.*, E.Salario, A.Id_Direccion FROM Historia_Cargo H JOIN Empleado E ...")

                        PARA CADA REGISTRO_FUENTE EN DATOS_FUENTE:
                            
                            // 2. TRANSFORMACIÓN: Obtener Llaves Sustitutas (SK) de las Dimensiones
                            ID_FECHA_INICIO_SK = OBTENER_ID_FECHA(REGISTRO_FUENTE.Fecha_Inicio)
                            ID_EMPLEADO_SK = BUSCAR_O_INSERTAR_SK_EMPLEADO(REGISTRO_FUENTE.Id_Empleado)
                            ID_PAIS_SK = OBTENER_SK_PAIS(REGISTRO_FUENTE.Id_Pais)
                            
                            // 3. TRANSFORMACIÓN: Cálculo de Medidas (Hechos)
                            SALARIO_MENSUAL = REGISTRO_FUENTE.Salario 
                            TIEMPO_DIAS = CALCULAR_DIAS_ENTRE(REGISTRO_FUENTE.Fecha_Inicio, REGISTRO_FUENTE.Fecha_Fin)

                            // 4. LOAD: Insertar el registro transformado
                            INSERTAR_SQL("
                                INSERT INTO FACT_HISTORIAL_LABORAL (
                                    Id_Empleado_SK, Id_Cargo_SK, Id_Pais_SK, Id_Fecha_Inicio_SK,
                                    Salario_Mensual, Tiempo_en_Cargo_Dias
                                )
                                VALUES (...);
                            ")

                        FIN PARA
                    FIN FUNCION
                </div>
                <p class="justificacion"><strong>Justificación:</strong> El proceso se centra en el reemplazo de Llaves Naturales por Llaves Sustitutas y la pre-calculación de medidas (Tiempo en Días) para la tabla de hechos.</p>
            `
        },
        {
            titulo: "2.3: Jerarquías Involucradas en las Dimensiones",
            pregunta: "Describa las jerarquías involucradas en las dimensiones diseñadas.",
            respuesta: `
                <ul>
                    <li><strong>DIM\_GEOGRAFIA (Jerarquía Geográfica):</strong> Región → País → Ciudad.</li>
                    <li><strong>DIM\_TIEMPO (Jerarquía de Calendario):</strong> Año → Trimestre → Mes → Día.</li>
                    <li><strong>DIM\_EMPLEADO (Jerarquía de Reporte):</strong> Empleado → Jefe Directo → Gerente (basada en la relación recursiva del OLTP).</li>
                </ul>
                <p class="justificacion">Las jerarquías son cruciales para la navegación (drill-down/roll-up) en herramientas de BI.</p>
            `
        }
    ],
    "Parte 3": [
        {
            titulo: "3.1: Pasos para el Diseño y Construcción del Modelo",
            pregunta: "Si usted tuviese que definir desde 0 el diseño y la construcción del modelo mencione conceptualmente los pasos que usted seguiría para iniciar el desarrollo.",
            respuesta: `
                <ol>
                    <li><strong>Definición de Requerimientos y Alcance:</strong> Identificar las necesidades de análisis de negocio.</li>
                    <li><strong>Modelado Dimensional (Diseño Kimball):</strong> Definir el Grano, Dimensiones y Medidas para crear el Esquema Estrella.</li>
                    <li><strong>Arquitectura Técnica:</strong> Selección de infraestructura (Cloud, On-Premise) y herramientas ETL.</li>
                    <li><strong>Desarrollo del ETL:</strong> Implementación de los procesos de Transformación y Carga de datos con aplicación de lógica SCD.</li>
                    <li><strong>Capa de Presentación:</strong> Construcción de DataMarts, reportes y dashboards para el consumo del usuario final.</li>
                </ol>
            `
        },
        {
            titulo: "3.2: ¿Qué es una Llave Subrogada (Sustituta)?",
            pregunta: "¿Qué es una llave subrogada (sustituta)?",
            respuesta: `
                <p>Una <strong>Llave Subrogada (SK)</strong> es una llave primaria artificial, simple y secuencial, generada por el Data Warehouse.</p>
                <p>Su función es doble: <strong>aislar</strong> la bodega de las llaves naturales de los sistemas fuente y permitir la gestión eficiente de los <strong>Cambios Lentamente Variables (SCD)</strong>.</p>
                
            `
        },
        {
            titulo: "3.3: Diferencias entre Tipos de Dimensiones (SCD)",
            pregunta: "Describa las diferencias entre tipos de dimensiones (SCD).",
            respuesta: `
                <table id="scd-table">
                    <thead>
                        <tr><th>Tipo</th><th>Manejo del Historial</th><th>Uso Principal</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>SCD Tipo 1</strong></td><td>Sobreescribe el valor anterior.</td><td>Historia no importante o correcciones.</td></tr>
                        <tr><td><strong>SCD Tipo 2</strong></td><td>Crea una <strong>nueva fila</strong> para el cambio (mantiene la historia completa).</td><td>Historia crítica (ej: cambios de área, cargo, jefe).</td></tr>
                    </tbody>
                </table>
                
            `
        },
        {
            titulo: "3.4: Diferencia entre OLTP y OLAP",
            pregunta: "¿Cuál es la diferencia entre OLTP y OLAP?",
            respuesta: `
                <table id="olap-oltp-table">
                    <thead>
                        <tr><th>Característica</th><th>OLTP (Transaction Processing)</th><th>OLAP (Analytical Processing)</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Propósito</strong></td><td>Captura y gestión de transacciones diarias.</td><td>Análisis de tendencias y toma de decisiones.</td></tr>
                        <tr><td><strong>Modelo</strong></td><td>Normalizado (Entidad-Relación).</td><td>Desnormalizado (Estrella, Copo de Nieve).</td></tr>
                        <tr><td><strong>Consultas</strong></td><td>Cortas y enfocadas a una fila.</td><td>Largas, complejas, de agregación.</td></tr>
                    </tbody>
                </table>
                
            `
        },
        {
            titulo: "3.5: Conceptos Generales Adicionales",
            pregunta: "Ciclo de Vida de BI, DataMart vs Bodega, Dimensión Degenerada, Tipos de Modelos (Estrella, Copo de Nieve, Constelación), Índices.",
            respuesta: `
                <h4>Ciclo de Vida de BI:</h4>
                <p><strong>Fuentes OLTP → ETL → Bodega de Datos (DW) → DataMarts → Reportes/Análisis → Toma de Decisiones.</strong></p>
                

                <h4>DataMart vs. Bodega:</h4>
                <p>La <strong>Bodega (DW)</strong> es el repositorio central, integrado y con alcance empresarial. El <strong>DataMart</strong> es un subconjunto temático, pequeño y enfocado a un único departamento o proceso (ej: DataMart de Nómina).</p>
                
                <h4>Dimensión Degenerada:</h4>
                <p>Una clave operacional (ej: número de factura, ID de orden) que se almacena directamente en la <strong>Tabla de Hechos</strong>. Se usa cuando el atributo no requiere una tabla de dimensión para describirlo.</p>
                
                <h4>Modelos Dimensionales:</h4>
                <p>El <strong>Estrella</strong> es el preferido por su rapidez de consulta. El <strong>Copo de Nieve</strong> normaliza las dimensiones (reduce redundancia) pero aumenta la complejidad de los *joins*.</p>

                <h4>Índices:</h4>
                <p>Estructuras que mejoran la velocidad de las operaciones de recuperación de datos. Son esenciales en un DW para optimizar la ejecución de las consultas analíticas sobre las grandes tablas de hechos.</p>
            `
        }
    ]
};

// =================================================================
// LÓGICA DE NAVEGACIÓN
// =================================================================

var menuPrincipal = document.getElementById('menuPrincipal');
var subMenuPreguntas = document.getElementById('subMenuPreguntas');
var listaPreguntas = document.getElementById('listaPreguntas');
var contenidoRespuesta = document.getElementById('contenidoRespuesta');
var tituloSeccion = document.getElementById('tituloSeccion');


function mostrarMenuParte(parte) {
    var preguntas = RESPUESTAS[parte];
    var i;
    
    // Configurar la interfaz para el submenu
    menuPrincipal.style.display = 'flex';
    subMenuPreguntas.style.display = 'block';
    contenidoRespuesta.style.display = 'none';
    
    tituloSeccion.textContent = parte;
    listaPreguntas.innerHTML = ''; 

    // Creacion de los botones de preguntas
    for (i = 0; i < preguntas.length; i++) {
        var pregunta = preguntas[i];
        var boton = document.createElement('button');
        boton.className = 'pregunta-btn';
        boton.textContent = pregunta.titulo;
        boton.dataset.index = i;
        boton.dataset.parte = parte;
        boton.onclick = function() {
            mostrarRespuesta(this.dataset.parte, parseInt(this.dataset.index));
        };
        listaPreguntas.appendChild(boton);
    }
}

function mostrarRespuesta(parte, index) {
    var item = RESPUESTAS[parte][index];

    contenidoRespuesta.style.display = 'block';
    contenidoRespuesta.innerHTML = `
        <h3>${item.titulo}</h3>
        <p><strong>Pregunta:</strong> ${item.pregunta}</p>
        <hr>
        <h4>Respuesta y Justificación:</h4>
        ${item.respuesta}
    `;

    // Si el contenido es la mini-aplicación, inicializar los datos de entrada
    if (item.titulo.includes("Mini-Aplicación Web")) {
        mostrarDatosDeEntradaApp(); 
    }
}


function volverMenuPrincipal() {
    menuPrincipal.style.display = 'flex';
    subMenuPreguntas.style.display = 'none';
    contenidoRespuesta.style.display = 'none';
    tituloSeccion.textContent = '';
}


// =================================================================
// LÓGICA DE LA MINI-APLICACIÓN (PARTE 1.5)
// =================================================================

function calcularYMostrarParticipacionApp() {
    var mapaSalarioTotalArea = new Map();
    var i;
    
    // Paso 1: Agregar los totales por área
    for (i = 0; i < V_Salario.length; i++) {
        var areaActual = V_Area[i];
        var salarioActual = V_Salario[i];
        var totalActual = mapaSalarioTotalArea.get(areaActual) || 0;
        mapaSalarioTotalArea.set(areaActual, totalActual + salarioActual);
    }
    
    // Paso 2: Generar y renderizar los resultados
    var resultados = [];
    
    for (i = 0; i < V_Salario.length; i++) {
        var salario = V_Salario[i];
        var area = V_Area[i];
        var salarioTotalArea = mapaSalarioTotalArea.get(area);
        var porcentaje = (salario / salarioTotalArea) * 100;

        resultados.push({
            empleado: V_Empleado[i],
            area: area,
            salario: salario,
            salarioTotalArea: salarioTotalArea,
            porcentaje: porcentaje.toFixed(2)
        });
    }
    
    renderizarResultadosApp(resultados);
}

function mostrarDatosDeEntradaApp() {
    var dataDisplay = document.getElementById('input-data-display');
    var output = "V_Empleado: " + V_Empleado.join(", ") + "\n";
    output += "V_Salario:  " + V_Salario.join(", ") + "\n";
    output += "V_Area:     " + V_Area.join(", ");
    dataDisplay.textContent = output;
}

function renderizarResultadosApp(resultados) {
    var tablaBody = document.querySelector('#app-participacion tbody');
    tablaBody.innerHTML = ''; 

    for(var j = 0; j < resultados.length; j++){
        var item = resultados[j];

        var fila = tablaBody.insertRow();
        
        fila.insertCell().textContent = item.empleado;
        fila.insertCell().textContent = item.area;
        fila.insertCell().textContent = `$${item.salario.toLocaleString()}`;
        fila.insertCell().textContent = `$${item.salarioTotalArea.toLocaleString()}`;
        
        var porcentajeCell = fila.insertCell();
        porcentajeCell.textContent = `${item.porcentaje}%`;
    }
}

// Inicializacion de la vista al cargar la pagina
document.addEventListener('DOMContentLoaded', function() {
    subMenuPreguntas.style.display = 'none';
    contenidoRespuesta.style.display = 'none';
});