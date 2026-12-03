/**
 * Buen Hogar - Lógica dinámica de la Ficha Técnica del Animal
 * Carga de datos según ID en URL (?id=...) e interactividad de galería de fotos
 */

document.addEventListener("DOMContentLoaded", () => {
    // Permitir iniciar una nueva postulación limpia desde la ficha
    sessionStorage.removeItem("postulacion_enviada");

    const params = new URLSearchParams(window.location.search);
    const mascotaId = (params.get("id") || "luna").toLowerCase();

    cargarDatosMascota(mascotaId);

    async function cargarDatosMascota(id) {
        let lista = [];
        try {
            const res = await fetch("data/mascotas.json");
            if (!res.ok) throw new Error("Error de red");
            lista = await res.json();
        } catch (e) {
            lista = getMascotasFallback();
        }

        const mascota = lista.find(m => m.id.toLowerCase() === id) || lista[0];
        inyectarDatosEnFicha(mascota);
    }

    function inyectarDatosEnFicha(m) {
        // Guardar mascota seleccionada en sessionStorage para el flujo de postulación
        sessionStorage.setItem("mascota_postulacion", JSON.stringify(m));

        // 1. Título y migas de pan
        document.title = `Ficha de ${m.nombre} · Buen Hogar`;
        const itemActual = document.querySelector(".item-actual");
        if (itemActual) itemActual.textContent = m.nombre;

        const categoriaRuta = document.querySelector(".categoria-ruta");
        if (categoriaRuta) categoriaRuta.textContent = m.especie === "perro" ? "Perros" : "Gatos";

        // 2. Foto principal y contador
        const fotoPrincipal = document.querySelector(".retrato-de-luna");
        if (fotoPrincipal) {
            fotoPrincipal.src = m.foto;
            fotoPrincipal.alt = `${m.nombre} - ${m.edad}`;
        }

        // 3. Miniaturas interactivas
        const contenedorMiniaturas = document.querySelector(".miniaturas");
        if (contenedorMiniaturas && m.fotosGaleria && m.fotosGaleria.length > 0) {
            contenedorMiniaturas.innerHTML = m.fotosGaleria.map((fotoUrl, idx) => `
                <button type="button" class="${idx === 0 ? 'foto-seleccionada' : 'foto-de-la-galer-a'}" aria-label="Ver foto ${idx + 1} de ${m.nombre}">
                    <img class="fotograf-a" src="${fotoUrl}" alt="Foto ${idx + 1}" width="160" height="110" />
                </button>
            `).join("");

            const contadorFotos = document.querySelector(".contador-de-fotos .cantidad");
            if (contadorFotos) contadorFotos.textContent = `1 de ${m.fotosGaleria.length}`;

            // Eventos para cambiar la foto principal al hacer clic en miniaturas
            const btns = contenedorMiniaturas.querySelectorAll("button");
            btns.forEach((btn, idx) => {
                btn.addEventListener("click", () => {
                    btns.forEach(b => {
                        b.classList.remove("foto-seleccionada");
                        b.classList.add("foto-de-la-galer-a");
                    });
                    btn.classList.add("foto-seleccionada");
                    btn.classList.remove("foto-de-la-galer-a");
                    if (fotoPrincipal) fotoPrincipal.src = m.fotosGaleria[idx];
                    if (contadorFotos) contadorFotos.textContent = `${idx + 1} de ${m.fotosGaleria.length}`;
                });
            });
        }

        // 4. Datos del panel derecho
        const identificador = document.querySelector(".identificador");
        if (identificador) identificador.textContent = m.codigo || "BH-0241";

        const nombreTitulo = document.querySelector(".nombre2");
        if (nombreTitulo) nombreTitulo.textContent = m.nombre;

        const personalidad = document.querySelector(".personalidad");
        if (personalidad) personalidad.textContent = m.personalidad;

        // Datos principales (Edad, Sexo, Tamaño)
        const valoresDatos = document.querySelectorAll(".datos-principales .valor");
        if (valoresDatos.length >= 3) {
            valoresDatos[0].textContent = m.edad;
            valoresDatos[1].textContent = m.sexo;
            valoresDatos[2].textContent = capitalizar(m.tamano);
        }

        const descripcionFicha = document.querySelector(".conoce-a-luna .descripci-n");
        if (descripcionFicha) {
            descripcionFicha.textContent = `${m.raza || 'Mestizo/a'} · ${m.peso || 'Mediano'}. ${m.personalidad}`;
        }

        const ubicacionRefugio = document.querySelector(".ubicaci-n .refugio");
        if (ubicacionRefugio) ubicacionRefugio.textContent = m.refugio;

        // 5. Botones de postulación actualizados con el nombre y URL
        const btnPostulacion = document.querySelector(".iniciar-adopci-n .bot-n2");
        if (btnPostulacion) {
            btnPostulacion.href = `datos_personales.html?id=${encodeURIComponent(m.id)}`;
            const etiqueta = btnPostulacion.querySelector(".etiqueta");
            if (etiqueta) etiqueta.textContent = `Quiero adoptar a ${m.nombre}`;
        }

        const btnBannerRefugio = document.querySelector(".refugio-responsable .bot-n3");
        if (btnBannerRefugio) {
            btnBannerRefugio.href = `datos_personales.html?id=${encodeURIComponent(m.id)}`;
            const etiqueta = btnBannerRefugio.querySelector(".etiqueta");
            if (etiqueta) etiqueta.textContent = `Iniciar postulación para ${m.nombre}`;
        }

        // 6. Historia de rescate
        const parrafosHistoria = document.querySelector(".historia");
        if (parrafosHistoria && m.historia) {
            parrafosHistoria.innerHTML = `<p>${m.historia}</p>`;
        }

        // 7. Requisitos de cuidado
        if (m.requisitos && m.requisitos.length > 0) {
            const contenedorRequisitos = document.querySelector(".su-hogar-ideal");
            if (contenedorRequisitos) {
                const reqHtml = m.requisitos.map(r => `
                    <div class="requisito-de-cuidado">
                        <img class="users" src="${r.icono || 'icons/house0.svg'}" alt="" width="22" height="22" />
                        <div class="contenido">
                            <h3 class="t-tulo2">${r.titulo}</h3>
                            <p class="descripci-n">${r.descripcion}</p>
                        </div>
                    </div>
                `).join("");
                contenedorRequisitos.innerHTML = `<h2 class="t-tulo">Lo que necesita para estar bien</h2>` + reqHtml;
            }
        }
    }

    function capitalizar(str) {
        if (!str) return "";
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
});

function getMascotasFallback() {
    return [
        {
            id: "luna", nombre: "Luna", especie: "perro", sexo: "Hembra", edad: "3 años",
            edadRango: "adulto", tamano: "mediano", compatibilidad: ["ninos", "perros"],
            etiquetaCompatibilidad: "Convive con niños", refugio: "Refugio Los Olivos · Río Grande, Tierra del Fuego",
            personalidad: "Tranquila, cariñosa y fan de los paseos protegidos.", foto: "Assets/luna_oficial_0.png",
            fotosGaleria: ["Assets/luna_oficial_0.png"],
            codigo: "BH-0241", peso: "18 kg", raza: "Mestiza fueguina",
            historia: "Luna llegó a Los Olivos en septiembre de 2025 tras ser rescatada durante una helada invernal en la zona del Cono de Sombra, cerca de la costa de Río Grande. Había pasado días soportando el viento y las temperaturas bajo cero, buscando refugio en un galpón abandonado. Al principio observaba todo tímida y con miedo desde su cucha calefaccionada; pero con la paciencia, abrigo y cariño del equipo, volvió a confiar plenamente. Hoy nos recibe moviendo la cola y corriendo alegre por el predio. Es una perrita noble, sensible y leal que necesita una familia fueguina que la proteja del frío y la integre al calor del hogar."
        },
        {
            id: "simon", nombre: "Simón", especie: "gato", sexo: "Macho", edad: "2 años",
            edadRango: "joven", tamano: "pequeno", compatibilidad: ["gatos"],
            etiquetaCompatibilidad: "Convive con gatos", refugio: "Patitas Fueguinas · Río Grande",
            personalidad: "Un compañero curioso que busca un sofá calefaccionado a tu lado.", foto: "Assets/simon.png",
            fotosGaleria: ["Assets/simon.png"], codigo: "BH-0242", peso: "4 kg", raza: "Común europeo",
            historia: "Simón fue rescatado de un patio industrial en la zona de Chacra XIII donde buscaba calor cerca de los motores. Es un gato dulce, ronroneador por naturaleza y sumamente limpio. Se adapta rápido a departamentos o casas con ventanas protegidas."
        },
        {
            id: "bruno", nombre: "Bruno", especie: "perro", sexo: "Macho", edad: "5 años",
            edadRango: "adulto", tamano: "grande", compatibilidad: ["perros"],
            etiquetaCompatibilidad: "Convive con perros", refugio: "Hogar del Viento · Tolhuin",
            personalidad: "Leal, sereno y protector. Su plan favorito es descansar a tus pies.", foto: "Assets/bruno.png",
            fotosGaleria: ["Assets/bruno.png"], codigo: "BH-0243", peso: "28 kg", raza: "Mestizo boyero",
            historia: "Bruno creció en una chacra en las afueras de Tolhuin. Su dueño anterior se mudó al norte y lo confió al refugio. Es un perro equilibrado, acostumbrado al frío y a convivir en manada. Camina muy bien con correa."
        },
        {
            id: "nala", nombre: "Nala", especie: "gato", sexo: "Hembra", edad: "1 año",
            edadRango: "joven", tamano: "pequeno", compatibilidad: ["gatos"],
            etiquetaCompatibilidad: "Convive con gatos", refugio: "Refugio del Estrecho · Río Grande",
            personalidad: "Juguetona, dulce y siempre atenta a cualquier movimiento.", foto: "Assets/nala.png",
            fotosGaleria: ["Assets/nala.png"], codigo: "BH-0244", peso: "3.2 kg", raza: "Mestiza tricolor",
            historia: "Nala fue encontrada como cachorrita dentro de una caja en el barrio Danés. Creció en una casa de tránsito y hoy está lista para alegrar un hogar definitivo."
        },
        {
            id: "toby", nombre: "Toby", especie: "gato", sexo: "Macho", edad: "8 meses",
            edadRango: "cachorro", tamano: "pequeno", compatibilidad: ["ninos", "gatos"],
            etiquetaCompatibilidad: "Convive con niños", refugio: "Rescataditos de la Margen Sur · Río Grande",
            personalidad: "Pura energía, curiosidad y afecto para una familia activa.", foto: "Assets/toby.png",
            fotosGaleria: ["Assets/toby.png"], codigo: "BH-0245", peso: "3.1 kg", raza: "Gatito mestizo",
            historia: "Toby fue rescatado junto a sus hermanitos en la zona de la Margen Sur. Es un gatito juguetón, curioso y muy mimoso que adora jugar con niños y explorar cada rincón de la casa."
        },
        {
            id: "mora", nombre: "Mora", especie: "gato", sexo: "Hembra", edad: "7 años",
            edadRango: "senior", tamano: "pequeno", compatibilidad: [],
            etiquetaCompatibilidad: "Hogar tranquilo", refugio: "Refugio San Roque · Ushuaia",
            personalidad: "La calma hecha gata. Disfruta de los pequeños mimos y las siestas.", foto: "Assets/mora.png",
            fotosGaleria: ["Assets/mora.png"], codigo: "BH-0246", peso: "3.8 kg", raza: "Pelaje negro común",
            historia: "Mora perteneció a una abuela que debió internarse en un centro de cuidados. Es una gata madura, sumamente respetuosa y dulce que solo busca un rincón tibio y cariños sinceros."
        }
    ];
}
