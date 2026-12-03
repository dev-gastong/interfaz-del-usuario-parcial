/**
 * Buen Hogar - Lógica dinámica de Galería y Filtros
 * Carga de datos desde JSON, filtrado reactivo y ordenamiento en tiempo real
 */

document.addEventListener("DOMContentLoaded", () => {
    // Al regresar a la galería principal, habilitamos iniciar una nueva postulación limpia
    sessionStorage.removeItem("postulacion_enviada");
    sessionStorage.removeItem("postulacion_paso1");
    sessionStorage.removeItem("postulacion_paso2");
    sessionStorage.removeItem("postulacion_paso3");

    const contenedorMascotas = document.querySelector(".mascotas");
    const contadorResultados = document.querySelector(".resultados .cantidad");
    const chipsEspecie = document.querySelectorAll(".filtro-chip");
    const selectEdad = document.getElementById("filtro-edad");
    const selectTamano = document.getElementById("filtro-tamano");
    const checkNinos = document.querySelector('input[name="ninos"]');
    const checkPerros = document.querySelector('input[name="perros"]');
    const checkGatos = document.querySelector('input[name="gatos"]');
    const selectOrden = document.getElementById("orden-mascotas");
    const btnLimpiar = document.querySelector(".limpiar");

    let mascotasData = [];
    let filtroEspecieActual = "todos";

    // Cargar datos desde JSON (con fallback para ejecución en file:// local)
    cargarMascotas();

    async function cargarMascotas() {
        try {
            const respuesta = await fetch("data/mascotas.json");
            if (!respuesta.ok) throw new Error("Error en red al cargar JSON");
            mascotasData = await respuesta.json();
        } catch (error) {
            console.warn("fetch() bloqueado por protocolo local file://, usando datos de respaldo integrados.", error);
            // Datos de respaldo idénticos al JSON para garantizar funcionamiento sin servidor local
            mascotasData = getMascotasFallback();
        }
        renderizarCatalogo(mascotasData);
    }

    // Renderizar tarjetas en el DOM
    function renderizarCatalogo(lista) {
        if (!contenedorMascotas) return;

        if (lista.length === 0) {
            contenedorMascotas.innerHTML = `
                <div style="background: #ffffff; border-radius: 20px; border: 1px solid rgba(69, 123, 157, 0.2); padding: 48px 24px; text-align: center; width: 100%;">
                    <p style="font-size: 18px; font-weight: 600; color: #1d3557; margin-bottom: 8px;">No se encontraron mascotas con esos criterios</p>
                    <p style="font-size: 14px; color: #457b9d; margin-bottom: 20px;">Probá seleccionando 'Todos' o limpiando los filtros de tamaño y edad.</p>
                    <button type="button" id="btn-restaurar-filtros" style="background: #f4a261; color: #1d3557; font-weight: 600; padding: 10px 24px; border-radius: 12px; cursor: pointer;">
                        Mostrar todas las mascotas
                    </button>
                </div>
            `;
            const btnRestaurar = document.getElementById("btn-restaurar-filtros");
            if (btnRestaurar) btnRestaurar.addEventListener("click", resetearFiltros);
            actualizarContador(0);
            return;
        }

        // Generar grilla de tarjetas
        let htmlCards = '<div class="fila-de-mascotas">';
        lista.forEach((m, index) => {
            if (index > 0 && index % 3 === 0) {
                htmlCards += '</div><div class="fila-de-mascotas">';
            }
            const iconoEspecie = m.especie === "perro" ? "icons/dog1.svg" : "icons/cat1.svg";
            const detalleUrl = `ficha_luna.html?id=${encodeURIComponent(m.id)}`;

            htmlCards += `
                <article class="tarjeta-de-mascota" data-id="${m.id}">
                    <div class="fotograf-a">
                        <a href="${detalleUrl}" title="Ver ficha de ${m.nombre}">
                            <img class="retrato" src="${m.foto}" alt="${m.nombre} - ${m.edad}" width="380" height="280" />
                        </a>
                        <div class="disponibilidad">
                            <span class="etiqueta-de-estado2">
                                <span class="etiqueta3">En adopción</span>
                            </span>
                        </div>
                        <button type="button" class="favorito" aria-label="Guardar ${m.nombre} en favoritos" onclick="toggleFavorito(this, event)">
                            <img class="heart" src="icons/heart0.svg" alt="" width="18" height="18" />
                        </button>
                    </div>
                    <div class="informaci-n">
                        <div class="identidad2">
                            <h3 class="nombre3"><a href="${detalleUrl}">${m.nombre}</a></h3>
                            <img class="dog2" src="${iconoEspecie}" alt="${m.especie}" width="18" height="18" />
                        </div>
                        <p class="caracter-sticas">${m.edad} · ${m.sexo} · ${capitalizar(m.tamano)}</p>
                        <p class="personalidad">${m.personalidad}</p>
                        <div class="etiqueta-de-estado2">
                            <img class="check" src="icons/check0.svg" alt="" width="16" height="16" />
                            <span class="etiqueta3">${m.etiquetaCompatibilidad}</span>
                        </div>
                        <div class="procedencia">
                            <img class="map-pin" src="icons/map-pin0.svg" alt="" width="16" height="16" />
                            <span class="refugio">${m.refugio}</span>
                        </div>
                        <a href="${detalleUrl}" class="ver-ficha">
                            <span class="acci-n">Conoce a ${m.nombre}</span>
                            <img class="arrow-up-right2" src="icons/arrow-up-right1.svg" alt="" width="16" height="16" />
                        </a>
                    </div>
                </article>
            `;
        });
        htmlCards += '</div>';

        contenedorMascotas.innerHTML = htmlCards;
        actualizarContador(lista.length);
    }

    // Filtrar la lista activa
    function aplicarFiltros() {
        let filtrados = [...mascotasData];

        // 1. Filtro por Especie
        if (filtroEspecieActual !== "todos") {
            filtrados = filtrados.filter(m => m.especie === filtroEspecieActual);
        }

        // 2. Filtro por Rango de Edad
        const edadSeleccionada = selectEdad ? selectEdad.value : "";
        if (edadSeleccionada) {
            filtrados = filtrados.filter(m => m.edadRango === edadSeleccionada || m.edadCategoria === edadSeleccionada);
        }

        // 3. Filtro por Tamaño
        const tamanoSeleccionado = selectTamano ? selectTamano.value : "";
        if (tamanoSeleccionado) {
            filtrados = filtrados.filter(m => m.tamano === tamanoSeleccionado);
        }

        // 4. Filtros de Compatibilidad
        if (checkNinos && checkNinos.checked) {
            filtrados = filtrados.filter(m => m.compatibilidad && m.compatibilidad.includes("ninos"));
        }
        if (checkPerros && checkPerros.checked) {
            filtrados = filtrados.filter(m => m.compatibilidad && m.compatibilidad.includes("perros"));
        }
        if (checkGatos && checkGatos.checked) {
            filtrados = filtrados.filter(m => m.compatibilidad && m.compatibilidad.includes("gatos"));
        }

        // 5. Ordenamiento
        const criterioOrden = selectOrden ? selectOrden.value : "";
        if (criterioOrden.includes("menor")) {
            filtrados.sort((a, b) => parseEdadMeses(a.edad) - parseEdadMeses(b.edad));
        } else if (criterioOrden.includes("mayor")) {
            filtrados.sort((a, b) => parseEdadMeses(b.edad) - parseEdadMeses(a.edad));
        }

        renderizarCatalogo(filtrados);
    }

    // Eventos de Chips de Especie (Todos, Perros, Gatos)
    chipsEspecie.forEach(chip => {
        chip.addEventListener("click", () => {
            chipsEspecie.forEach(c => c.classList.remove("activo"));
            chip.classList.add("activo");

            const texto = chip.textContent.trim().toLowerCase();
            if (texto.includes("perro")) filtroEspecieActual = "perro";
            else if (texto.includes("gato")) filtroEspecieActual = "gato";
            else filtroEspecieActual = "todos";

            aplicarFiltros();
        });
    });

    // Eventos de Selectores y Checkboxes
    if (selectEdad) selectEdad.addEventListener("change", aplicarFiltros);
    if (selectTamano) selectTamano.addEventListener("change", aplicarFiltros);
    if (checkNinos) checkNinos.addEventListener("change", aplicarFiltros);
    if (checkPerros) checkPerros.addEventListener("change", aplicarFiltros);
    if (checkGatos) checkGatos.addEventListener("change", aplicarFiltros);
    if (selectOrden) selectOrden.addEventListener("change", aplicarFiltros);

    // Botón Limpiar filtros
    if (btnLimpiar) {
        btnLimpiar.addEventListener("click", (e) => {
            e.preventDefault();
            resetearFiltros();
        });
    }

    function resetearFiltros() {
        filtroEspecieActual = "todos";
        chipsEspecie.forEach((c, idx) => {
            if (idx === 0) c.classList.add("activo");
            else c.classList.remove("activo");
        });
        if (selectEdad) selectEdad.value = "";
        if (selectTamano) selectTamano.value = "";
        if (checkNinos) checkNinos.checked = false;
        if (checkPerros) checkPerros.checked = false;
        if (checkGatos) checkGatos.checked = false;
        if (selectOrden) selectOrden.selectedIndex = 0;

        renderizarCatalogo(mascotasData);
    }

    function actualizarContador(cantidad) {
        if (!contadorResultados) return;
        if (cantidad === 1) {
            contadorResultados.textContent = "1 compañero te espera";
        } else {
            contadorResultados.textContent = `${cantidad} compañeros te esperan`;
        }
    }

    function capitalizar(str) {
        if (!str) return "";
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function parseEdadMeses(edadStr) {
        if (!edadStr) return 0;
        const num = parseInt(edadStr) || 0;
        if (edadStr.includes("mes")) return num;
        if (edadStr.includes("año")) return num * 12;
        return num;
    }
});

// Función global para alternar favoritos con feedback visual
window.toggleFavorito = function(btn, event) {
    event.stopPropagation();
    event.preventDefault();
    btn.classList.toggle("guardado");
    const img = btn.querySelector("img");
    if (btn.classList.contains("guardado")) {
        btn.style.background = "#e76f51";
        if (img) img.style.filter = "brightness(0) invert(1)";
    } else {
        btn.style.background = "#ffffff";
        if (img) img.style.filter = "none";
    }
};

// Respaldo de datos para compatibilidad inmediata en file:///
function getMascotasFallback() {
    return [
        {
            id: "luna", nombre: "Luna", especie: "perro", sexo: "Hembra", edad: "3 años",
            edadRango: "adulto", tamano: "mediano", compatibilidad: ["ninos", "perros"],
            etiquetaCompatibilidad: "Convive con niños", refugio: "Refugio Los Olivos · Río Grande",
            personalidad: "Tranquila, cariñosa y fan de los paseos protegidos.", foto: "Assets/luna_oficial_0.png"
        },
        {
            id: "simon", nombre: "Simón", especie: "gato", sexo: "Macho", edad: "2 años",
            edadRango: "joven", tamano: "pequeno", compatibilidad: ["gatos"],
            etiquetaCompatibilidad: "Convive con gatos", refugio: "Patitas Fueguinas · Río Grande",
            personalidad: "Un compañero curioso que busca un sofá calefaccionado a tu lado.", foto: "Assets/simon.png"
        },
        {
            id: "bruno", nombre: "Bruno", especie: "perro", sexo: "Macho", edad: "5 años",
            edadRango: "adulto", tamano: "grande", compatibilidad: ["perros"],
            etiquetaCompatibilidad: "Convive con perros", refugio: "Hogar del Viento · Tolhuin",
            personalidad: "Leal, sereno y protector. Su plan favorito es descansar a tus pies.", foto: "Assets/bruno.png"
        },
        {
            id: "nala", nombre: "Nala", especie: "gato", sexo: "Hembra", edad: "1 año",
            edadRango: "joven", tamano: "pequeno", compatibilidad: ["gatos"],
            etiquetaCompatibilidad: "Convive con gatos", refugio: "Refugio del Estrecho · Río Grande",
            personalidad: "Juguetona, dulce y siempre atenta a cualquier movimiento.", foto: "Assets/nala.png"
        },
        {
            id: "toby", nombre: "Toby", especie: "gato", sexo: "Macho", edad: "8 meses",
            edadRango: "cachorro", tamano: "pequeno", compatibilidad: ["ninos", "gatos"],
            etiquetaCompatibilidad: "Convive con niños", refugio: "Rescataditos de la Margen Sur · Río Grande",
            personalidad: "Pura energía, curiosidad y afecto para una familia activa.", foto: "Assets/toby.png"
        },
        {
            id: "mora", nombre: "Mora", especie: "gato", sexo: "Hembra", edad: "7 años",
            edadRango: "senior", tamano: "pequeno", compatibilidad: [],
            etiquetaCompatibilidad: "Hogar tranquilo", refugio: "Refugio San Roque · Ushuaia",
            personalidad: "La calma hecha gata. Disfruta de los pequeños mimos y las siestas.", foto: "Assets/mora.png"
        }
    ];
}
