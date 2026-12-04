const baseDeDatos = [
    { 
        nombre: "Hyatt Ziva", 
        ciudad: "puerto vallarta", 
        tipo: "hotel",
        accesibilidad: ["motriz"],
        descripcion: "Suites en planta baja, acceso a elevadores y duchas roll in-shower, barras de seguridad y elevadores de baño",
        imagen: "images/hyatt-ziva.jpg",
        telefono: "+52 322 226 5000", 
        informacion: "https://www.hyatt.com/ziva/es-ES/pvrif-hyatt-ziva-puerto-vallarta",
        estrellas: 5
    },
    { 
        nombre: "Hotel Riu Vallarta", 
        ciudad: "puerto vallarta", 
        tipo: "hotel",
        accesibilidad: ["motriz"],
        descripcion: "Asistencia personalizada y instalaciones que ofrecen servicios para personas en silla de ruedas",
        imagen: "images/riu-vallarta.jpg",
        telefono: "+52 322 226 7250", 
        informacion: "https://www.riu.com/es/hotel/mexico/vallarta-riviera-nayarit/hotel-riu-vallarta?utm_source=google&utm_medium=cpc&utm_campaign=0_4_MX_ES_VAC_SEM_BRAND%20HOTEL%20DEST_MX_VALLARTA&utm_content=SEM_BRAND%20HOTEL_MX_VALLARTA_HOTEL-VALLARTA&utm_creative_format=text&gclsrc=aw.ds&gad_source=1&gad_campaignid=21110935638&gbraid=0AAAAAD5ycjLeYcBad-jJgxFwDHS8dkDtQ&gclid=Cj0KCQiA_P_XBhDvARIsALHjSUU3EmaU4p8cBLei5uPoEOjqpfSH8N8k8K_zYyzkV-w9Ly5SF-tSJoMaAmV5EALw_wcB",
        estrellas: 4
    },
    { 
        nombre: "La Dolce Vita Nuevo Vallarta", 
        ciudad: "bahía de banderas", 
        tipo: "restaurante",
        accesibilidad: ["motriz"],
        descripcion: "Cuenta con baños y mesas adaptadas para personas con silla de ruedas en la planta inferior",
        imagen: "images/la-vita.jpg",
        telefono: "+52 322 297 2222", 
        informacion: "https://www.facebook.com/p/La-Dolce-Vita-Nvo-Vallarta-100054332304388/?locale=es_LA",
        estrellas: 4
    },
    { 
        nombre: "Hotel Mio Riviera Nayarit", 
        ciudad: "bahía de banderas", 
        tipo: "hotel",
        accesibilidad: ["motriz", "visual"],
        descripcion: "Estacionamiento para vehículos equipados de sulla de ruedas, letreros en braile y iluminación para señalización",
        imagen: "images/mio-rivera.jpg",
        telefono: "+52 322 226 3922", 
        informacion: "https://miorivieranayarit.com/?gad_source=1&gad_campaignid=22515890157&gbraid=0AAAAA-wWeMgWPMsb_Rrgsm6tDVsgnCtNX&gclid=Cj0KCQiA_P_XBhDvARIsALHjSUUKJqfmpRRldRB0WM1uyKCo8lYgJ4SHG-kP6P-WZ9F4dRJwztQ5tewaAiDnEALw_wcB",
        estrellas: 5
    },
    { 
        nombre: "Restaurante Café Lukumbe", 
        ciudad: "puerto vallarta", 
        tipo: "restaurante",
        accesibilidad: ["motriz"],
        descripcion: "El establecimiento está adaptado con rampa, estacionamiento accesible, baños adaptados y espacios entre mesas adecuados para silla de ruedas",
        imagen: "images/cafe-lukumbe.jpg",
        telefono: "+52 322 225 6000", 
        informacion: "https://www.facebook.com/lukumbevallarta/?locale=es_LA",
        estrellas: 4
    },
    {
        nombre: "Krystal Puerto Vallarta", 
        ciudad: "puerto vallarta", 
        tipo: "hotel",
        accesibilidad: ["motriz", "visual"],
        descripcion: "Dispone de unidades habilitadas para personas con movilidad reducida, con puertas anchas y baños adaptados con barras de asistencia",
        imagen: "images/krystal-vallarta.jpg",
        telefono: "+52 322 226 070", 
        informacion: "https://www.krystal-puertovallarta.com/",
        estrellas: 4
    },
    { 
        nombre: "Krystal Grand Puerto Vallarta", 
        ciudad: "puerto vallarta", 
        tipo: "hotel",
        accesibilidad: ["motriz", "visual"],
        descripcion: "Habitaciones adaptadas, elevadores y rampas en áreas comunes y restaurantes, además de préstamo de sillas de ruedas en recepción",
        imagen: "images/krysta-grand.jpg",
        telefono: "+52 322 176 1976", 
        informacion: "https://www.krystalgrand-puertovallarta.com",
        estrellas: 4
    },
    { 
        nombre: "Bahia", 
        ciudad: "bahía de banderas", 
        tipo: "restaurante",
        accesibilidad: ["motriz"],
        descripcion: "Adaptaciones para personas en silla de ruedas en todo el restaurante, baños con lavamanos bajos y cubiculos con barras de apoyo",
        imagen: "images/bahia-bahia.jpg",
        telefono: "+52 833 284 9288", 
        informacion: "https://www.hyatt.com/ziva/es-ES/pvrif-hyatt-ziva-puerto-vallarta",
        estrellas: 5
    },
    { 
        nombre: "Campomar Restaurante", 
        ciudad: "puerto vallarta", 
        tipo: "restaurante",
        accesibilidad: ["motriz", "visual"],
        descripcion: "Entrada sin barreras y accesibilidad en comedores y sanitarios, su menú tambien se puede pedir en braile ",
        imagen: "images/campos.jpg",
        telefono: "+52 322 224 0122", 
        informacion: "https://www.campomar.mx/",
        estrellas: 4
    },
    { 
        nombre: "Melia", 
        ciudad: "puerto vallarta", 
        tipo: "hotel",
        accesibilidad: ["motriz", "auditiva"],
        descripcion: "Cuenta con rampas y elevadores para sillas de ruedas y personal capacitado en la atencion oportuna,",
        imagen: "images/melia-vallarta.jpg",
        telefono: "+52 322 980 0790", 
        informacion: "https://www.melia.com",
        estrellas: 4

    },    
    { 
        nombre: "Farm to Table", 
        ciudad: "bahía de banderas", 
        tipo: "restaurantes",
        accesibilidad: ["motriz", "auditiva"],
        descripcion: "Cuenta con poca contaminacion acustica y caminos más anchos para el paso de sillas de ruedas o andaderas",
        imagen: "images/rttr.jpg",
        telefono: "+52 322 126 8062", 
        informacion: "https://ranchoorganicoeleden.com",
        estrellas: 5

    } 
];

// =========================================
// OBTENER ELEMENTOS DEL HTML
// =========================================
const formulario = document.getElementById('formulario-busqueda');
const inputCiudad = document.getElementById('ciudad');
const selectDiscapacidad = document.getElementById('discapacidad');
const listaResultados = document.getElementById('lista-lugares');
const mensajeError = document.getElementById('mensaje-error');
const btnBuscar = document.getElementById('btn-buscar');
const selectCategoria = document.getElementById('categoria'); 

// =========================================
// LÓGICA DE BÚSQUEDA
// =========================================
btnBuscar.addEventListener('click', function() {
    mensajeError.textContent = "";
    listaResultados.innerHTML = "";

    // Leemos los valores
    // El .normalize("NFD") separa la letra del acento, y el .replace() borra el acento. Para que encontremos coincidencias sin importar acentos o mayúsculas/minúsculas.
    const ciudadBuscada = inputCiudad.value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    const discapacidadBuscada = selectDiscapacidad.value;
    const categoriaBuscada = selectCategoria.value;

    // Validación
    if (ciudadBuscada === "") {
        mensajeError.textContent = "Por favor, ingresa una ciudad para buscar.";
        return;
    }

    // Filtrado
    const resultadosFiltrados = baseDeDatos.filter(function(lugar) {
        // La misma limpieza al dato de la base de datos, para que la comparación sea correcta sin importar acentos o mayúsculas/minúsculas.
const ciudadLugarNormalizada = lugar.ciudad.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const coincideCiudad = (ciudadLugarNormalizada === ciudadBuscada);

        // Verificamos Accesibilidad
        let coincideAccesibilidad = true;
        if (discapacidadBuscada !== "todas" && discapacidadBuscada !== "") {
            coincideAccesibilidad = lugar.accesibilidad.includes(discapacidadBuscada);
        }

        // Verificamos Categoría
        let coincideCategoria = true;
        if (categoriaBuscada !== "todos") {
            coincideCategoria = (lugar.tipo === categoriaBuscada);
        }

        return coincideCiudad && coincideAccesibilidad && coincideCategoria;
    });

    // Mostrar resultados
    if (resultadosFiltrados.length === 0) {
        listaResultados.innerHTML = `<p class="mensaje-inicial">No encontramos opciones de turismo accesible en "${ciudadBuscada.toUpperCase()}" con esos filtros.</p>`;
    } else {
        resultadosFiltrados.forEach(function(lugar) {
            const tarjeta = document.createElement('article');
            
            const estrellasLlenas = '★'.repeat(lugar.estrellas);
            const estrellasVacias = '☆'.repeat(5 - lugar.estrellas);

            tarjeta.innerHTML = `
                <img src="${lugar.imagen}" alt="Fotografía de ${lugar.nombre}" class="imagen-ficha">
                <div class="contenido-ficha">
                    <h4>${lugar.nombre}</h4>
                    
                    <div class="contenedor-estrellas" aria-label="Calificación de accesibilidad: ${lugar.estrellas} de 5 estrellas">
                        <span class="estrellas">${estrellasLlenas}${estrellasVacias}</span>
                        <span class="texto-estrellas">(${lugar.estrellas}/5 accesibilidad)</span>
                    </div>

                    <p><strong>Ciudad:</strong> <span style="text-transform: capitalize;">${lugar.ciudad}</span></p>
                    <p><strong>Categoría:</strong> <span style="text-transform: capitalize;">${lugar.tipo}</span></p>
                    <p><strong>Accesibilidad:</strong> ${lugar.accesibilidad.join(', ')}</p>
                    <p><em>${lugar.descripcion}</em></p>
                    
                    <div class="contacto-ficha">
                        <a href="tel:${lugar.telefono.replace(/\s/g, '')}" class="btn-contacto">📞 Llamar</a>
                        <a href="${lugar.informacion}" target="_blank" rel="noopener noreferrer" class="btn-contacto">🌐 Más Información </a>
                    </div>
                </div>
            `;
            
            listaResultados.appendChild(tarjeta);
        });
    }
});
