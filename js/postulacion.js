/**
 * Buen Hogar - Sistema Dinámico de Postulación y Wizard de 3 Pasos
 * Maneja persistencia en sessionStorage, validación en tiempo real,
 * carga dinámica de la mascota seleccionada y generación del comprobante.
 */

document.addEventListener("DOMContentLoaded", async () => {
    const ruta = window.location.pathname.toLowerCase();
    const esFormulario = ruta.includes("datos_personales.html") || ruta.includes("vivienda.html") || ruta.includes("experiencia_y_revision.html");

    // Si la postulación ya fue enviada, evitar que al volver atrás se edite un formulario ya enviado
    if (esFormulario && sessionStorage.getItem("postulacion_enviada") === "true") {
        window.location.replace("galeria.html");
        return;
    }

    // 1. Obtener o inicializar la mascota seleccionada
    const mascotaActual = await obtenerMascotaPostulacion();

    // 2. Identificar en qué paso del formulario estamos
    if (ruta.includes("datos_personales.html")) {
        inicializarPaso1(mascotaActual);
    } else if (ruta.includes("vivienda.html")) {
        inicializarPaso2(mascotaActual);
    } else if (ruta.includes("experiencia_y_revision.html")) {
        inicializarPaso3(mascotaActual);
    } else if (ruta.includes("confirmacion.html")) {
        inicializarConfirmacion(mascotaActual);
    }
});

// Cubre bfcache (botón Atrás en celulares/navegadores móviles)
window.addEventListener("pageshow", () => {
    const ruta = window.location.pathname.toLowerCase();
    const esFormulario = ruta.includes("datos_personales.html") || ruta.includes("vivienda.html") || ruta.includes("experiencia_y_revision.html");
    if (esFormulario && sessionStorage.getItem("postulacion_enviada") === "true") {
        window.location.replace("galeria.html");
    }
});

/**
 * Obtiene la mascota desde sessionStorage o URL query param, con fallback a mascotas.json o datos por defecto
 */
async function obtenerMascotaPostulacion() {
    const params = new URLSearchParams(window.location.search);
    const paramId = params.get("id");

    let mascotaGuardada = null;
    try {
        const stored = sessionStorage.getItem("mascota_postulacion");
        if (stored) mascotaGuardada = JSON.parse(stored);
    } catch (e) {
        console.warn("No se pudo leer sessionStorage:", e);
    }

    // Si viene un ID específico en la URL y difiere del guardado, priorizamos el de la URL
    if (paramId && (!mascotaGuardada || mascotaGuardada.id.toLowerCase() !== paramId.toLowerCase())) {
        let lista = [];
        try {
            const res = await fetch("data/mascotas.json");
            if (res.ok) lista = await res.json();
        } catch (e) {
            // Fallback si no hay fetch disponible
            lista = [
                {
                    id: "luna", nombre: "Luna", especie: "perro", sexo: "Hembra", edad: "3 años",
                    tamano: "mediano", refugio: "Refugio Los Olivos · Río Grande, Tierra del Fuego",
                    foto: "Assets/luna_oficial_0.png"
                }
            ];
        }
        const encontrada = lista.find(m => m.id.toLowerCase() === paramId.toLowerCase());
        if (encontrada) {
            mascotaGuardada = encontrada;
            sessionStorage.setItem("mascota_postulacion", JSON.stringify(encontrada));
        }
    }

    // Si aún no hay mascota definida, asignamos Luna por defecto
    if (!mascotaGuardada) {
        mascotaGuardada = {
            id: "luna",
            nombre: "Luna",
            especie: "perro",
            sexo: "Hembra",
            edad: "3 años",
            tamano: "mediano",
            refugio: "Refugio Los Olivos · Río Grande, Tierra del Fuego",
            foto: "Assets/luna_oficial_0.png"
        };
        sessionStorage.setItem("mascota_postulacion", JSON.stringify(mascotaGuardada));
    }

    return mascotaGuardada;
}

/**
 * Actualiza la tarjeta lateral del resumen de la mascota en los pasos 1, 2 y 3
 */
function actualizarSidebarMascota(m) {
    if (!m) return;

    const sobreTitulo = document.querySelector(".sobre-tu-postulaci-n");
    if (sobreTitulo) sobreTitulo.textContent = `UN HOGAR PARA ${m.nombre.toUpperCase()}`;

    const retrato = document.querySelector(".resumen-de-adopci-n .retrato-de-luna");
    if (retrato) {
        retrato.src = m.foto;
        retrato.alt = `${m.nombre} - Candidata a adopción`;
    }

    const nombre = document.querySelector(".resumen-de-adopci-n .nombre2");
    if (nombre) nombre.textContent = m.nombre;

    const carac = document.querySelector(".resumen-de-adopci-n .caracter-sticas");
    if (carac) carac.textContent = `${m.edad} · ${m.sexo} · Tamaño ${m.tamano || 'mediano'}`;

    const ref = document.querySelector(".resumen-de-adopci-n .refugio");
    if (ref) ref.textContent = m.refugio || "Refugio Los Olivos · Río Grande";

    const comp = document.querySelector(".resumen-de-adopci-n .compromiso");
    if (comp) {
        comp.textContent = `Adoptar es el comienzo de una vida juntos. Revisamos cada solicitud para encontrar el mejor hogar para ${m.nombre}.`;
    }

    // Actualizar enlace de retorno a ficha
    const enlaceVolver = document.querySelector(".navegaci-n-del-formulario .bot-n");
    if (enlaceVolver && enlaceVolver.getAttribute("href")?.includes("ficha_luna.html")) {
        enlaceVolver.href = `ficha_luna.html?id=${encodeURIComponent(m.id)}`;
    }
}

/**
 * PASO 1: Datos Personales
 */
function inicializarPaso1(mascota) {
    actualizarSidebarMascota(mascota);

    const form = document.querySelector("form");
    if (!form) return;
    form.noValidate = true;

    // Establecer fecha máxima (hoy - 18 años) en el picker de fecha
    const inputNac = document.getElementById("input-nacimiento");
    if (inputNac) {
        const hoy = new Date();
        const maxFecha = new Date(hoy.getFullYear() - 18, hoy.getMonth(), hoy.getDate());
        inputNac.max = maxFecha.toISOString().split("T")[0];
        inputNac.min = "1900-01-01";
    }

    // Recuperar datos previos de sessionStorage si existen
    const guardado = sessionStorage.getItem("postulacion_paso1");
    if (guardado) {
        try {
            const data = JSON.parse(guardado);
            if (data.nombre) document.getElementById("input-nombre").value = data.nombre;
            if (data.apellidos) document.getElementById("input-apellidos").value = data.apellidos;
            if (data.email) document.getElementById("input-email").value = data.email;
            if (data.telefono) document.getElementById("input-telefono").value = data.telefono;
            if (data.nacimiento) document.getElementById("input-nacimiento").value = data.nacimiento;
            if (data.ciudad) document.getElementById("input-ciudad").value = data.ciudad;
            if (data.codigo_postal && document.getElementById("input-cp")) {
                document.getElementById("input-cp").value = data.codigo_postal;
            }
        } catch (e) {
            console.error("Error al cargar datos previos de paso 1", e);
        }
    }

    const reglasPaso1 = [
        {
            id: "input-nombre",
            validar: v => /^[a-zA-ZÀ-ÿ\u00f1\u00d1\s'-]{2,60}$/.test(v) ? "" : "Ingresá un nombre válido (solo letras, mínimo 2 caracteres)."
        },
        {
            id: "input-apellidos",
            validar: v => /^[a-zA-ZÀ-ÿ\u00f1\u00d1\s'-]{2,60}$/.test(v) ? "" : "Ingresá un apellido válido (solo letras, mínimo 2 caracteres)."
        },
        {
            id: "input-email",
            validar: v => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v) ? "" : "Ingresá un correo electrónico válido (ej: nombre@dominio.com)."
        },
        {
            id: "input-telefono",
            validar: v => {
                if (!/^[+\d\s()-]+$/.test(v)) return "El teléfono solo puede contener números, espacios, +, - o paréntesis.";
                const digitos = v.replace(/\D/g, "");
                return digitos.length >= 8 && digitos.length <= 15 ? "" : "Ingresá un teléfono válido (entre 8 y 15 dígitos).";
            }
        },
        {
            id: "input-nacimiento",
            validar: v => {
                if (!v) return "Seleccioná tu fecha de nacimiento.";
                return esMayorDeEdad(v, 18) ? "" : "Debés ser mayor de 18 años para postularte.";
            }
        },
        {
            id: "input-ciudad",
            validar: v => /^(?=.*[a-zA-ZÀ-ÿ\u00f1\u00d1]).{2,80}$/.test(v) ? "" : "Ingresá una ciudad válida (mínimo 2 caracteres)."
        },
        {
            id: "input-cp",
            validar: v => /^([0-9]{4}|[A-Za-z][0-9]{4}[A-Za-z]{3})$/.test(v.replace(/\s+/g, "")) ? "" : "Ingresá un código postal válido (ej: 9420 o V9420AAA)."
        }
    ];

    configurarValidacionEnVivo(reglasPaso1);

    // Actualizar ícono visual de email válido
    const inputEmail = document.getElementById("input-email");
    const checkEmailIcon = document.querySelector(".entrada2 .circle-check");
    const actualizarIconoEmail = () => {
        if (!inputEmail || !checkEmailIcon) return;
        const ok = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(inputEmail.value.trim());
        checkEmailIcon.style.opacity = ok ? "1" : "0.25";
    };
    actualizarIconoEmail();
    inputEmail?.addEventListener("input", actualizarIconoEmail);

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const checkPriv = form.querySelector('input[name="privacidad"]');
        const formOk = validarFormulario(reglasPaso1);
        if (!formOk) return;

        if (checkPriv && !checkPriv.checked) {
            mostrarErrorCheckbox(checkPriv, "Debés aceptar la política de privacidad para continuar.");
            return;
        }

        const dataPaso1 = {
            nombre: document.getElementById("input-nombre")?.value.trim() || "",
            apellidos: document.getElementById("input-apellidos")?.value.trim() || "",
            email: document.getElementById("input-email")?.value.trim() || "",
            telefono: document.getElementById("input-telefono")?.value.trim() || "",
            nacimiento: document.getElementById("input-nacimiento")?.value.trim() || "",
            ciudad: document.getElementById("input-ciudad")?.value.trim() || "",
            codigo_postal: document.getElementById("input-cp")?.value.trim() || ""
        };

        // Guardar en sessionStorage
        sessionStorage.setItem("postulacion_paso1", JSON.stringify(dataPaso1));

        // Navegar a paso 2
        window.location.href = "vivienda.html";
    });
}

/**
 * PASO 2: Tu Hogar y Entorno
 */
function inicializarPaso2(mascota) {
    actualizarSidebarMascota(mascota);

    const form = document.querySelector("form");
    if (!form) return;
    form.noValidate = true;

    // Manejo de interacción visual de radios en vivienda
    configurarRadiosVisuales();

    // Recuperar datos previos
    const guardado = sessionStorage.getItem("postulacion_paso2");
    if (guardado) {
        try {
            const data = JSON.parse(guardado);
            if (data.tipo_vivienda) {
                const radio = form.querySelector(`input[name="tipo_vivienda"][value="${data.tipo_vivienda}"]`);
                if (radio) {
                    radio.checked = true;
                    actualizarEstiloRadio(radio);
                }
            }
            if (data.tenencia) {
                const radio = form.querySelector(`input[name="tenencia"][value="${data.tenencia}"]`);
                if (radio) {
                    radio.checked = true;
                    actualizarEstiloRadio(radio);
                }
            }
            if (data.direccion) document.getElementById("input-direccion").value = data.direccion;
            if (data.habitantes) document.getElementById("input-habitantes").value = data.habitantes;
            if (data.tiempo_sola) document.getElementById("input-tiempo").value = data.tiempo_sola;
            if (data.jardin_cerrado !== undefined) {
                const checkJardin = form.querySelector('input[name="jardin_cerrado"]');
                if (checkJardin) checkJardin.checked = Boolean(data.jardin_cerrado);
            }
        } catch (e) {
            console.error("Error al cargar datos previos de paso 2", e);
        }
    }

    const reglasPaso2 = [
        {
            id: "input-direccion",
            validar: v => /^(?=.*[a-zA-ZÀ-ÿ\u00f1\u00d1]).{5,120}$/.test(v) ? "" : "Ingresá una dirección real y completa (mínimo 5 caracteres)."
        },
        {
            id: "input-habitantes",
            validar: v => v.length >= 3 && /[a-zA-ZÀ-ÿ\u00f1\u00d10-9]/.test(v) ? "" : "Indicá quiénes viven en la casa (mínimo 3 caracteres)."
        },
        {
            id: "input-tiempo",
            validar: v => v.length >= 1 && /[a-zA-ZÀ-ÿ\u00f1\u00d10-9]/.test(v) ? "" : "Indicá cuántas horas estaría sola al día (ej: 4 horas)."
        }
    ];

    configurarValidacionEnVivo(reglasPaso2);

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        if (!validarFormulario(reglasPaso2)) return;

        const tipoViviendaInput = form.querySelector('input[name="tipo_vivienda"]:checked');
        const tenenciaInput = form.querySelector('input[name="tenencia"]:checked');
        const checkJardin = form.querySelector('input[name="jardin_cerrado"]');

        const dataPaso2 = {
            tipo_vivienda: tipoViviendaInput ? tipoViviendaInput.value : "casa_jardin",
            tenencia: tenenciaInput ? tenenciaInput.value : "propia",
            direccion: document.getElementById("input-direccion")?.value.trim() || "",
            habitantes: document.getElementById("input-habitantes")?.value.trim() || "",
            tiempo_sola: document.getElementById("input-tiempo")?.value.trim() || "",
            jardin_cerrado: checkJardin ? checkJardin.checked : true
        };

        sessionStorage.setItem("postulacion_paso2", JSON.stringify(dataPaso2));
        window.location.href = "experiencia_y_revision.html";
    });
}

/**
 * PASO 3: Experiencia y Revisión en Vivo
 */
function inicializarPaso3(mascota) {
    actualizarSidebarMascota(mascota);

    const form = document.querySelector("form");
    if (!form) return;
    form.noValidate = true;

    configurarRadiosVisuales();

    // 1. Inyectar datos reales de los Pasos 1 y 2 en las tarjetas de revisión
    cargarResumenPaso1();
    cargarResumenPaso2();

    // 2. Recuperar datos previos de paso 3 si existen
    const guardado = sessionStorage.getItem("postulacion_paso3");
    if (guardado) {
        try {
            const data = JSON.parse(guardado);
            if (data.experiencia) {
                const radio = form.querySelector(`input[name="experiencia"][value="${data.experiencia}"]`);
                if (radio) {
                    radio.checked = true;
                    actualizarEstiloRadio(radio);
                }
            }
            if (data.detalle_experiencia) {
                document.getElementById("input-detalle").value = data.detalle_experiencia;
            }
            if (data.otros_animales) {
                const radio = form.querySelector(`input[name="otros_animales"][value="${data.otros_animales}"]`);
                if (radio) {
                    radio.checked = true;
                    actualizarEstiloRadio(radio);
                }
            }
        } catch (e) {
            console.error("Error al cargar paso 3", e);
        }
    }

    // 2b. Actualización en vivo del resumen "03 · Tu experiencia"
    const actualizarResumenPaso3 = () => {
        const elTipo = document.getElementById("resumen-exp-tipo");
        const elDetalle = document.getElementById("resumen-exp-detalle");
        const elMascota = document.getElementById("resumen-exp-mascota");

        const expChecked = form.querySelector('input[name="experiencia"]:checked')?.value || "si";
        const otrosChecked = form.querySelector('input[name="otros_animales"]:checked')?.value || "no";
        const detalleTexto = document.getElementById("input-detalle")?.value.trim() || "";

        if (elTipo) {
            const textoExp = expChecked === "primera_vez" ? "Sería la primera vez" : "Sí, tengo experiencia";
            const textoOtros = otrosChecked === "si" ? "Con otros animales en casa" : "Sin otros animales en casa";
            elTipo.textContent = `${textoExp} · ${textoOtros}`;
        }
        if (elDetalle) {
            elDetalle.textContent = detalleTexto || "Sin experiencia previa declarada (primera vez).";
        }
        if (elMascota) {
            elMascota.textContent = `Solicitud para ${mascota.nombre} · ${mascota.codigo || "BH-0241"}`;
        }
    };

    actualizarResumenPaso3();
    document.getElementById("input-detalle")?.addEventListener("input", actualizarResumenPaso3);
    form.querySelectorAll('input[name="experiencia"], input[name="otros_animales"]').forEach(radio => {
        radio.addEventListener("change", actualizarResumenPaso3);
    });

    // El campo de detalle de experiencia es opcional; solo limitamos longitud máxima razonable
    const reglasPaso3 = [
        {
            id: "input-detalle",
            validar: v => v.length <= 1000 ? "" : "El detalle no puede superar los 1000 caracteres."
        }
    ];

    configurarValidacionEnVivo(reglasPaso3);

    // 3. Al enviar la postulación final
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        if (!validarFormulario(reglasPaso3)) return;

        const c1 = form.querySelector('input[name="compromiso1"]');
        const c2 = form.querySelector('input[name="compromiso2"]');
        if (c1 && !c1.checked) {
            mostrarErrorCheckbox(c1, "Debés aceptar este compromiso de adopción responsable.");
            return;
        }
        if (c2 && !c2.checked) {
            mostrarErrorCheckbox(c2, "Debés confirmar que los datos ingresados son correctos.");
            return;
        }

        const expInput = form.querySelector('input[name="experiencia"]:checked');
        const otrosInput = form.querySelector('input[name="otros_animales"]:checked');

        const dataPaso3 = {
            experiencia: expInput ? expInput.value : "si",
            detalle_experiencia: document.getElementById("input-detalle")?.value.trim() || "",
            otros_animales: otrosInput ? otrosInput.value : "no"
        };
        sessionStorage.setItem("postulacion_paso3", JSON.stringify(dataPaso3));

        // Generar número de solicitud único (Ej: BH-2026-8492)
        const codigoGenerado = `BH-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const ahora = new Date();
        const opcionesFecha = { day: "numeric", month: "long", year: "numeric" };
        const fechaTexto = `Enviada el ${ahora.toLocaleDateString("es-AR", opcionesFecha)}`;

        const comprobante = {
            codigo: codigoGenerado,
            fecha: fechaTexto,
            fechaISO: ahora.toISOString(),
            mascota: mascota
        };
        sessionStorage.setItem("postulacion_comprobante", JSON.stringify(comprobante));

        // Redirigir a confirmación
        window.location.href = "confirmacion.html";
    });
}

/**
 * Rellena la tarjeta de revisión del Paso 1 con lo que escribió el usuario
 */
function cargarResumenPaso1() {
    const raw = sessionStorage.getItem("postulacion_paso1");
    if (!raw) return;

    try {
        const p1 = JSON.parse(raw);
        const seccion1 = document.querySelectorAll(".revisi-n-de-la-solicitud .secci-n-de-revisi-n")[0];
        if (!seccion1) return;

        const parrafos = seccion1.querySelectorAll(".dato");
        if (parrafos.length >= 3) {
            let fechaFormateada = p1.nacimiento || "Fecha no indicada";
            if (p1.nacimiento && /^\d{4}-\d{2}-\d{2}$/.test(p1.nacimiento)) {
                const [anio, mes, dia] = p1.nacimiento.split("-");
                fechaFormateada = `${dia}/${mes}/${anio}`;
            }
            if (p1.nombre || p1.apellidos) {
                parrafos[0].textContent = `${p1.nombre} ${p1.apellidos} · ${fechaFormateada}`;
            }
            if (p1.email || p1.telefono) {
                parrafos[1].textContent = `${p1.email} · ${p1.telefono}`;
            }
            if (p1.ciudad || p1.codigo_postal) {
                parrafos[2].textContent = [p1.ciudad, p1.codigo_postal].filter(Boolean).join(" · CP ");
            }
        }
    } catch (e) {
        console.warn("Error cargando resumen paso 1:", e);
    }
}

/**
 * Rellena la tarjeta de revisión del Paso 2 con lo que seleccionó/escribió el usuario
 */
function cargarResumenPaso2() {
    const raw = sessionStorage.getItem("postulacion_paso2");
    if (!raw) return;

    try {
        const p2 = JSON.parse(raw);
        const seccion2 = document.querySelectorAll(".revisi-n-de-la-solicitud .secci-n-de-revisi-n")[1];
        if (!seccion2) return;

        const nombresVivienda = {
            piso: "Piso / Departamento",
            casa_jardin: "Casa con jardín",
            casa_sin_jardin: "Casa sin jardín",
            otra: "Otra vivienda"
        };

        const parrafos = seccion2.querySelectorAll(".dato");
        if (parrafos.length >= 4) {
            const labelVivienda = nombresVivienda[p2.tipo_vivienda] || "Casa con jardín";
            const labelTenencia = p2.tenencia === "alquilada" ? "Alquilada" : "Propia";
            parrafos[0].textContent = `${labelVivienda} · ${labelTenencia}`;

            if (p2.direccion) parrafos[1].textContent = p2.direccion;
            if (p2.habitantes || p2.tiempo_sola) {
                parrafos[2].textContent = `${p2.habitantes || '2 adultos'} · Sola aprox. ${p2.tiempo_sola || '4 horas al día'}`;
            }

            if (p2.jardin_cerrado) {
                parrafos[3].textContent = "Patio/terreno cerrado y protegido del viento";
            } else {
                parrafos[3].textContent = "Sin patio cerrado o cerramiento exterior";
            }
        }
    } catch (e) {
        console.warn("Error cargando resumen paso 2:", e);
    }
}

/**
 * PASO 4: Confirmación y Comprobante
 */
function inicializarConfirmacion(mascota) {
    // 1. Obtener datos del comprobante generado
    let comprobante = null;
    try {
        const raw = sessionStorage.getItem("postulacion_comprobante");
        if (raw) comprobante = JSON.parse(raw);
    } catch (e) {
        console.warn("Error leyendo comprobante:", e);
    }

    // 2. Obtener datos del solicitante (Paso 1)
    let paso1 = null;
    try {
        const rawP1 = sessionStorage.getItem("postulacion_paso1");
        if (rawP1) paso1 = JSON.parse(rawP1);
    } catch (e) {
        console.warn("Error leyendo paso1:", e);
    }

    const nombreUsuario = (paso1 && paso1.nombre) ? paso1.nombre : "Ana";
    const emailUsuario = (paso1 && paso1.email) ? paso1.email : "ana.garcia@email.com";
    const codigoSolicitud = (comprobante && comprobante.codigo) ? comprobante.codigo : "BH-2026-0148";
    const fechaSolicitud = (comprobante && comprobante.fecha) ? comprobante.fecha : "Enviada el 30 de noviembre de 2026";

    // 3. Actualizar textos de saludo personalizado
    const parrafoAgradecimiento = document.querySelector(".agradecimiento");
    if (parrafoAgradecimiento) {
        parrafoAgradecimiento.innerHTML = `Gracias, <strong>${nombreUsuario}</strong>, por querer darle un hogar cálido a <strong>${mascota.nombre}</strong> frente al frío fueguino. El equipo de ${mascota.refugio || 'Los Olivos'} ha recibido tu postulación y se pondrá en contacto pronto.`;
    }

    // Correo destinatario
    const destinatario = document.querySelector(".destinatario");
    if (destinatario) {
        destinatario.innerHTML = `${emailUsuario}<br />Si no lo encuentras, revisa la carpeta de spam.`;
    }

    // 4. Actualizar ficha del comprobante digital
    const imgMascota = document.querySelector(".comprobante-de-solicitud .luna");
    if (imgMascota) {
        imgMascota.src = mascota.foto;
        imgMascota.alt = `${mascota.nombre} - Mascota en proceso de adopción`;
    }

    const nombreMascota = document.querySelector(".comprobante-de-solicitud .nombre2");
    if (nombreMascota) nombreMascota.textContent = mascota.nombre;

    const datosMascota = document.querySelector(".comprobante-de-solicitud .datos-de-luna");
    if (datosMascota) {
        datosMascota.textContent = `${mascota.edad} · ${mascota.sexo} · ${mascota.tamano || 'Mediana'}`;
    }

    const refugioMascota = document.querySelector(".comprobante-de-solicitud .refugio");
    if (refugioMascota) refugioMascota.textContent = mascota.refugio;

    const refCodigo = document.querySelector(".comprobante-de-solicitud .c-digo");
    if (refCodigo) refCodigo.textContent = codigoSolicitud;

    const refFecha = document.querySelector(".comprobante-de-solicitud .fecha");
    if (refFecha) refFecha.textContent = fechaSolicitud;

    // Etapa 3 ("Conocéis a Luna")
    const etapaConocer = document.querySelectorAll(".pr-ximos-pasos .siguiente-etapa")[2];
    if (etapaConocer) {
        const tituloEtapa = etapaConocer.querySelector(".t-tulo4");
        if (tituloEtapa) tituloEtapa.textContent = `Conocéis a ${mascota.nombre}`;
    }

    // Enlace final de vuelta
    const volverFicha = document.querySelector(".volver-a-la-mascota");
    if (volverFicha) {
        volverFicha.href = `ficha_luna.html?id=${encodeURIComponent(mascota.id)}`;
        volverFicha.textContent = `Volver a la ficha de ${mascota.nombre}`;
    }

    // Limpiar todos los datos de los pasos del formulario al finalizar
    sessionStorage.removeItem("postulacion_paso1");
    sessionStorage.removeItem("postulacion_paso2");
    sessionStorage.removeItem("postulacion_paso3");
    sessionStorage.setItem("postulacion_enviada", "true");

    // Interceptar el botón "Atrás" del navegador/celular para redirigir a la galería limpia
    try {
        history.pushState(null, "", window.location.href);
        window.addEventListener("popstate", () => {
            window.location.replace("galeria.html");
        });
    } catch (e) {
        console.warn("No se pudo interceptar el historial:", e);
    }
}

/**
 * Añade interactividad visual a los botones de radio personalizados
 */
function configurarRadiosVisuales() {
    const radioInputs = document.querySelectorAll('input[type="radio"].radio-oculto');
    radioInputs.forEach(input => {
        input.addEventListener("change", () => {
            actualizarEstiloRadio(input);
        });
    });
}

function actualizarEstiloRadio(inputActivo) {
    const nombre = inputActivo.name;
    const todosDelGrupo = document.querySelectorAll(`input[name="${nombre}"]`);

    todosDelGrupo.forEach(input => {
        const label = input.closest(".opci-n");
        if (label) {
            if (input.checked) {
                label.classList.add("opci-n-activa", "opci-n2");
                const img = label.querySelector(".indicador-radio img");
                if (img) img.src = "icons/circle-check0.svg";
            } else {
                label.classList.remove("opci-n-activa", "opci-n2");
                const img = label.querySelector(".indicador-radio img");
                if (img) img.src = "icons/circle0.svg";
            }
        }
    });
}

/**
 * Motor de validaciones compartidas para los 3 formularios
 */
function esMayorDeEdad(fechaISO, minAnios = 18) {
    const partes = fechaISO.split("-");
    if (partes.length !== 3) return false;
    const anio = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10) - 1;
    const dia = parseInt(partes[2], 10);
    if (anio < 1900 || anio > new Date().getFullYear()) return false;

    const nacimiento = new Date(anio, mes, dia);
    if (Number.isNaN(nacimiento.getTime())) return false;

    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const diffMes = hoy.getMonth() - nacimiento.getMonth();
    if (diffMes < 0 || (diffMes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }
    return edad >= minAnios;
}

function aplicarEstadoErrorCampo(input, mensaje) {
    const contenedorEntrada = input.closest(".entrada, .entrada2, .entrada3");
    const campoWrapper = input.closest(".campo-de-formulario, .campo-de-formulario2");
    if (!campoWrapper) return;

    let msgEl = campoWrapper.querySelector(".mensaje-error");
    if (mensaje) {
        if (contenedorEntrada) contenedorEntrada.classList.add("campo-invalido");
        if (!msgEl) {
            msgEl = document.createElement("span");
            msgEl.className = "mensaje-error";
            msgEl.setAttribute("role", "alert");
            campoWrapper.appendChild(msgEl);
        }
        msgEl.textContent = mensaje;
    } else {
        if (contenedorEntrada) contenedorEntrada.classList.remove("campo-invalido");
        if (msgEl) msgEl.remove();
    }
}

function configurarValidacionEnVivo(reglas) {
    reglas.forEach(regla => {
        const input = document.getElementById(regla.id);
        if (!input) return;

        input.addEventListener("blur", () => {
            const msg = regla.validar(input.value.trim());
            aplicarEstadoErrorCampo(input, msg);
        });

        input.addEventListener("input", () => {
            const contenedorEntrada = input.closest(".entrada, .entrada2, .entrada3");
            if (contenedorEntrada && contenedorEntrada.classList.contains("campo-invalido")) {
                const msg = regla.validar(input.value.trim());
                aplicarEstadoErrorCampo(input, msg);
            }
        });
    });
}

function validarFormulario(reglas) {
    let primerInvalido = null;

    reglas.forEach(regla => {
        const input = document.getElementById(regla.id);
        if (!input) return;
        const msg = regla.validar(input.value.trim());
        aplicarEstadoErrorCampo(input, msg);
        if (msg && !primerInvalido) {
            primerInvalido = input;
        }
    });

    if (primerInvalido) {
        primerInvalido.focus();
        primerInvalido.scrollIntoView({ behavior: "smooth", block: "center" });
        return false;
    }
    return true;
}

function mostrarErrorCheckbox(checkbox, mensaje) {
    const label = checkbox.closest("label");
    if (label) {
        label.scrollIntoView({ behavior: "smooth", block: "center" });
        let msgEl = label.parentElement.querySelector(".mensaje-error-check");
        if (!msgEl) {
            msgEl = document.createElement("span");
            msgEl.className = "mensaje-error mensaje-error-check";
            msgEl.setAttribute("role", "alert");
            label.insertAdjacentElement("afterend", msgEl);
        }
        msgEl.textContent = mensaje;
        checkbox.addEventListener("change", () => {
            if (checkbox.checked && msgEl) msgEl.remove();
        }, { once: true });
    }
    checkbox.focus();
}
