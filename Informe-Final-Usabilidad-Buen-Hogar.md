# Informe Técnico de Usabilidad, Heurísticas y Evolución del Producto

**Proyecto:** Buen Hogar — Red de Refugios (Portal de Adopción Responsable de Mascotas · Caso 3)  
**Materia:** Interfaz del Usuario — Examen Final (2026)  
**URL en producción (GitHub Pages):** `https://dev-gastong.github.io/interfaz-del-usuario-final/`  
**Repositorio:** `https://github.com/dev-gastong/interfaz-del-usuario-final`  
**Anexo de datos y gráficos (Excel):** `https://docs.google.com/spreadsheets/d/1FbdR_-VCcLeCWP3B_ZsOfks_tSeZQUZEGgX8Wqk2OKE/edit?usp=sharing`

---

## 1. Resumen Ejecutivo y Contexto del Proyecto

**Buen Hogar** es una aplicación web responsive orientada a la adopción responsable de perros y gatos en **Río Grande, Tolhuin y Ushuaia (Tierra del Fuego, Argentina)**. El producto acompaña al usuario desde la exploración del catálogo hasta el envío completo de una solicitud de adopción en 3 pasos y la obtención de un comprobante digital imprimible.

Para la instancia de Examen Final, el proyecto evolucionó desde un prototipo visual estático hacia una aplicación web funcional del lado del cliente:
- **Datos desacoplados en JSON (`data/mascotas.json`)** con información verosímil y contextualizada al clima y refugios fueguinos (Refugio Los Olivos, Patitas Fueguinas, Hogar del Viento, Refugio del Estrecho, Rescataditos de la Margen Sur y Refugio San Roque).
- **Lógica dinámica en JavaScript Vanilla (`js/galeria.js`, `js/ficha.js`, `js/postulacion.js`)** con filtrado combinado en tiempo real, carga dinámica de fichas mediante parámetros URL (`?id=`), persistencia multi-paso en `sessionStorage`, resumen en vivo y validaciones completas.
- **Identidad visual propia** coherente entre Figma y la web (paleta azul petróleo `#1d3557` / `#457b9d`, acento cálido `#f4a261`, fondos claros `#f8f9fa` y logotipo vectorial de huella).

---

## 2. Correcciones Previas Aplicadas (Base del Segundo Parcial)

Antes de incorporar el dinamismo y someter la plataforma a pruebas con usuarios, se subsanaron todas las observaciones detectadas en la evaluación del Segundo Parcial:

1. **Formularios 100% interactivos y tipeables:** Se eliminaron los atributos `value="..."` fijos heredados de la exportación inicial de diseño que impedían o confundían la edición, reemplazándolos por `placeholder="..."` descriptivos y estilos explícitos (`cursor: text; pointer-events: auto; user-select: text;`).
2. **Separación y mejora de campos clave:** En el Paso 1 (`datos_personales.html`), se reemplazó el campo de texto de fecha por un selector nativo `<input type="date">` y se separaron **Ciudad** y **Código postal** en campos independientes.
3. **Simplificación del Paso 2 (`vivienda.html`):** Se eliminó el campo redundante de altura de cerramiento y se corrigió la disposición flex en columna (`.opci-n3 .contenido2`) para que el texto aclaratorio quede ordenado debajo del título del checkbox.
4. **Corrección de datos e íconos SVG:** Se corrigió la clasificación de *Toby* (de perro a gato), se repararon los trazados SVG desplazados en los íconos de perro (`icons/dog0.svg`–`dog3.svg`) y la superposición de dedos en el logotipo (`icons/paw-print0.svg`), y se eliminaron miniaturas duplicadas en la ficha de Luna.
5. **Resumen en vivo del Paso 3 (`experiencia_y_revision.html`):** Se reemplazó el texto estático de revisión de *"03 · Tu experiencia"* por actualización en tiempo real vinculada directamente a lo que el usuario escribe y selecciona en la misma página.

---

## 3. Análisis Completo de Heurísticas de Usabilidad (Jakob Nielsen)

A continuación se fundamentan las decisiones de diseño e interacción de **Buen Hogar** bajo las **10 Heurísticas de Usabilidad de Jakob Nielsen**:

### H1. Visibilidad del estado del sistema
*El sistema debe mantener siempre informado al usuario sobre lo que está ocurriendo mediante retroalimentación adecuada en un tiempo razonable.*

- **Indicador de progreso de 3 pasos:** En `datos_personales.html`, `vivienda.html` y `experiencia_y_revision.html`, una barra superior numerada (`01 Tus datos` → `02 Tu vivienda` → `03 Tu experiencia`) resalta la etapa activa en azul oscuro (`#1d3557`) y marca en verde (`#2b7a4b`) las etapas ya completadas.
- **Contador reactivo de resultados:** En `galeria.html`, al activar filtros se actualiza al instante el texto (`"X compañeros te esperan"`).
- **Feedback inmediato de acciones y validaciones:** El botón de favoritos en cada tarjeta cambia de color al guardarse, el ícono de verificación del correo ajusta su opacidad al detectar un formato válido, y el resumen del Paso 3 refleja en vivo las respuestas ingresadas.
- **Comprobante con código único:** En `confirmacion.html`, se muestra el estado `"SOLICITUD ENVIADA CON ÉXITO"` junto a un código de expediente generado dinámicamente (ej. `BH-2026-XXXX`) y la fecha exacta.

### H2. Relación entre el sistema y el mundo real
*El sistema debe hablar el idioma del usuario, con palabras, frases y conceptos familiares en lugar de términos técnicos.*

- **Lenguaje empático y cercano:** Se priorizan llamados claros orientados al propósito del adoptante: *"Conoce a Luna"*, *"Quiero adoptar a Luna"*, *"Un hogar para Luna"* y *"Tu solicitud ya está en buenas manos"*.
- **Ambientación regional verosímil:** Toda la narrativa, requisitos y ejemplos corresponden al contexto real de **Río Grande y Tierra del Fuego** (código postal `9420`, característica telefónica `2964`, barrios como *Chacra II* o *Margen Sur*, y cuidados frente al viento y heladas invernales).
- **Iconografía reconocible:** Se utilizan íconos universales de perro, gato, casa, llave, cerco, calendario y escudo de refugio verificado.

### H3. Control y libertad del usuario
*Los usuarios a menudo eligen funciones por error y necesitan una "salida de emergencia" clara para abandonar el estado no deseado sin pasar por un proceso extenso.*

- **Navegación reversible en todo el flujo:** Cada paso del formulario incluye el botón **"Volver a la ficha"** / **"Paso anterior"**, además del enlace **"Cancelar postulación y regresar al inicio"**.
- **Edición directa desde la revisión:** En `experiencia_y_revision.html`, los bloques *"01 · Tus datos personales"* y *"02 · Tu vivienda"* cuentan con enlaces **"Editar"** que devuelven al paso correspondiente conservando los datos cargados mientras la solicitud sigue en curso.
- **Reinicio rápido de filtros:** En `galeria.html`, el enlace **"Limpiar filtros"** (y el botón *"Mostrar todas las mascotas"* cuando no hay coincidencias) permite volver al catálogo completo en un clic.

### H4. Consistencia y estándares
*Los usuarios no deben preguntarse si diferentes palabras, situaciones o acciones significan lo mismo.*

- **Sistema visual unificado:** Se mantiene la misma cabecera institucional (`Buen Hogar · RED DE REFUGIOS`), pie de página, paleta cromática (`#1d3557` para títulos y acciones primarias, `#457b9d` para acentos secundarios, `#f4a261` para el CTA principal de adopción) y tipografía en las 6 pantallas del recorrido y en el prototipo de Figma.
- **Patrones estándar de la web:** Migas de pan (`← Todos los compañeros / Perros / Luna`), asteriscos (`*`) únicamente para campos obligatorios, botones primarios a la derecha y secundarios a la izquierda, y selector nativo de fecha (`<input type="date">`).

### H5. Prevención de errores
*Mejor que buenos mensajes de error es un diseño cuidadoso que prevenga que ocurra un problema en primer lugar.*

- **Restricciones preventivas en inputs:** El selector de fecha limita dinámicamente `max` a la fecha actual menos 18 años para evitar postulaciones de menores de edad.
- **Placeholders de formato:** Cada input muestra un ejemplo claro del dato esperado (`"Ej: +54 9 2964 55-4321"`, `"Ej: 9420"`, `"Ej: Av. San Martín 680 (B° Chacra II)"`) reduciendo ambigüedades.
- **Validación por tipo y contenido en JS:** Se valida en `blur` y `submit` que el teléfono tenga entre 8 y 15 dígitos válidos, que nombres y ciudades no contengan números ni solo espacios, y que el código postal respete el formato argentino.
- **Respaldo de datos offline:** Si `fetch("data/mascotas.json")` falla por restricciones CORS en ejecución local (`file:///`), el sistema carga automáticamente un respaldo equivalente sin romper la interfaz.

### H6. Reconocimiento antes que recuerdo
*Minimizar la carga de memoria del usuario haciendo visibles objetos, acciones y opciones.*

- **Sidebar persistente de la mascota:** Durante los 3 pasos del formulario, una tarjeta lateral fija recuerda constantemente a quién se está postulando (foto, nombre, edad, sexo, tamaño y refugio).
- **Opciones visuales seleccionables:** En el Paso 2 se presentan tarjetas clicables con ícono (*Piso*, *Casa con jardín*, *Casa sin jardín*, *Otra vivienda*; *Propia*, *Alquilada*) en lugar de obligar a redactar la configuración del hogar.
- **Revisión consolidada antes de enviar:** El Paso 3 muestra juntas todas las respuestas de los Pasos 1, 2 y 3 antes de confirmar el envío definitivo.

### H7. Flexibilidad y eficiencia de uso
*Atajos y aceleradores que hacen más rápida la interacción tanto para usuarios novatos como frecuentes.*

- **Acceso directo destacado:** Desde el banner superior de `galeria.html` (*"Hola, soy Luna"*), el usuario puede ir directo a la ficha destacada o explorar con filtros rápidos por especie (*Todos / Perros / Gatos*).
- **Autopersistencia al retroceder durante la carga:** Gracias a `sessionStorage`, si el usuario vuelve a un paso anterior para corregir un dato antes de enviar, no pierde lo ya completado en las demás etapas.
- **Comprobante listo para imprimir/guardar:** En `confirmacion.html`, el botón **"Descargar comprobante"** ejecuta `window.print()` con estilos `@media print` optimizados para guardar en PDF o imprimir sin elementos innecesarios.

### H8. Estética y diseño minimalista
*Los diálogos no deben contener información irrelevante o raramente necesaria.*

- **Jerarquía visual limpia:** Cada tarjeta del catálogo prioriza lo esencial para tomar una decisión (foto, disponibilidad, nombre, especie, edad/sexo/tamaño, rasgo breve, compatibilidad y refugio), dejando la historia completa, salud y requisitos detallados para la pantalla de ficha.
- **División progresiva del formulario:** Se dividió la postulación en 3 etapas temáticas cortas y aireadas con amplios márgenes blancos y bordes suaves, evitando saturar al usuario en una sola pantalla.

### H9. Ayudar a los usuarios a reconocer, diagnosticar y recuperarse de los errores
*Los mensajes de error deben expresarse en lenguaje claro, indicar con precisión el problema y sugerir constructivamente una solución.*

- **Mensajes específicos y accionables:** En lugar de alertas genéricas, `js/postulacion.js` muestra mensajes puntuales debajo de cada campo con borde rojo suave (`#e63946`), por ejemplo: *"Ingresá un teléfono válido (entre 8 y 15 dígitos)"* o *"Debés ser mayor de 18 años para postularte"*.
- **Foco y desplazamiento automático:** Al intentar avanzar con errores, la página hace scroll suave y enfoca automáticamente el primer campo a corregir, limpiando el error apenas el usuario comienza a corregirlo.
- **Estado vacío recuperable:** Si una combinación de filtros en la galería da 0 resultados, se muestra un mensaje explicativo con el botón **"Mostrar todas las mascotas"**.

### H10. Ayuda y documentación
*Aunque es mejor que el sistema pueda usarse sin documentación, puede ser necesario proporcionar ayuda y orientación contextual.*

- **Microcopys de ayuda contextual:** Cada campo complejo incluye texto aclaratorio debajo (ej. *"Debes ser mayor de 18 años"*, *"Te llamaremos para conocerte mejor"*, *"Pensando en un día habitual"*).
- **Bloques informativos de tranquilidad:** Cada etapa incluye una nota destacada (*"Tus datos, bien cuidados"*, *"La seguridad también es cuidado"*, *"El siguiente paso es conversar"*) que explica qué hará el refugio con la información y cuáles son los tiempos de respuesta (3–5 días laborables).
- **Canales de contacto visibles:** En la ficha, formularios, confirmación y pie de página se ofrece contacto directo con el refugio (`hola@buenhogar.org` / `adopciones@buenhogar.org`).

---

## 4. Principios Adicionales Aplicados (Responsive y Accesibilidad)

- **Diseño Responsive:** Uso de CSS Grid y Flexbox adaptables (`galeria.css`, `ficha_luna.css`, formularios y `confirmacion.css`) para garantizar lectura y operación cómoda tanto en escritorio como en dispositivos móviles (donde se realizó el 80% de las pruebas).
- **Accesibilidad Semántica:** Uso de etiquetas `<main>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<fieldset>`/`<legend>`, asociación explícita `<label for="...">` en todos los inputs, atributos `aria-label`, `role="alert"` en mensajes de error y contraste adecuado entre texto (`#1d3557`) y fondos claros (`#ffffff` / `#f8f9fa`).

---

## 5. Validación con Usuarios Reales (Encuesta a 10 Personas)

Se compartió el enlace público de GitHub Pages (`https://dev-gastong.github.io/interfaz-del-usuario-final/`) con **10 participantes externos**, solicitándoles completar el recorrido completo (filtrar en galería → ingresar a una ficha → completar los 3 pasos del formulario → visualizar el comprobante).

> 📊 **Gráficos y tabla completa de respuestas:** `https://docs.google.com/spreadsheets/d/1FbdR_-VCcLeCWP3B_ZsOfks_tSeZQUZEGgX8Wqk2OKE/edit?usp=sharing`

### Resumen cuantitativo obtenido (N = 10)

- **Dispositivos utilizados:**
  - Celular / Smartphone: **80%** (8 usuarios)
  - Computadora / Notebook: **20%** (2 usuarios)
  - Tablet: **0%** (0 usuarios)
- **Tasa de finalización de la tarea principal:**
  - Completó la postulación hasta el comprobante sin problemas: **90%** (9 usuarios)
  - No pudo completarla: **10%** (1 usuario)
- **Mensajes de ayuda y validación:**
  - Consideró los mensajes de error muy claros: **80%** (8 usuarios)
  - No vio mensajes de error / no probó equivocarse: **20%** (2 usuarios)
- **Puntuaciones promedio por criterio (escala 1 al 5):**
  - **Claridad de uso:** **4,4 / 5** (70% calificó con 5; 10% con 4; 10% con 3; 10% con 2)
  - **Filtros y búsqueda en galería:** **4,7 / 5** (90% calificó con 5; 10% con 2)
  - **Facilidad de la tarea principal (formulario 3 pasos):** **4,6 / 5** (70% calificó con 5; 20% con 4; 10% con 3)
  - **Navegación entre pantallas:** **4,4 / 5** (70% calificó con 5; 20% con 4; 10% con 1)
  - **Estética y confianza:** **4,3 / 5** (60% calificó con 5; 30% con 4; 10% con 1)
  - **Legibilidad y diseño en pantalla:** **4,3 / 5** (70% calificó con 5; 10% con 4; 10% con 3; 10% con 1)

---

## 6. Análisis del Feedback Abierto, Decisiones de Diseño e Iteración Aplicada

A partir de las **7 respuestas abiertas** recibidas en las preguntas *"¿Hubo algo que te confundió, te frenó o te resultó incómodo?"* y *"¿Qué mejorarías, agregarías o cambiarías en la página?"*, se evaluó cada observación según su severidad, especificidad y viabilidad técnica:

| Observación del usuario | Evaluación y decisión | Acción / Justificación |
|---|---|---|
| **Volver atrás en celular tras enviar el formulario permitía editarlo:** *"Que al terminar el formulario hice hacia atrás y podía modificar las respuestas del formulario ya mandado, creo que sería mejor tener en cuenta las interacciones de dispositivos como el celular y que volver atrás tenga el mismo comportamiento que volver al menú principal."* | **Aplicada (Prioridad Alta)** | Fue la observación más valiosa de la prueba. Se modificó `js/postulacion.js`, `js/galeria.js` y `js/ficha.js` para que al llegar a `confirmacion.html` se limpien todos los datos guardados en `sessionStorage`, se marque el envío como finalizado y se intercepte tanto el evento `popstate` como `pageshow` (bfcache móvil), redirigiendo automáticamente a `galeria.html` con la aplicación limpia si el usuario presiona "Atrás". |
| **Falta de claridad en el campo de experiencia:** No se entendía con precisión a qué se refería el campo de texto de *"Tu experiencia"*. | **Aplicada (Prioridad Media-Alta)** | Se reescribió la etiqueta y el `placeholder` en `experiencia_y_revision.html` dando un ejemplo concreto de experiencia cuidando mascotas, y se transformó el campo en **opcional** (quitando `required` y la validación obligatoria de longitud en `js/postulacion.js`). Si el usuario lo deja vacío, el resumen asume *"Sin experiencia previa declarada (primera vez)"*. |
| **Mayúscula en el nombre de la marca:** Se observó el uso en minúsculas de *"buen hogar"* en encabezados/pie. | **Aplicada (Prioridad Baja · Estética)** | Se actualizó la tipografía visible de la marca a **"Buen Hogar"** en encabezados y pies de página de todas las vistas HTML para reforzar la prolijidad e identidad institucional. |
| **Foto muy ampliada en tarjeta del comprobante (PC):** *"La tarjeta del comprobante, creo que estaría bueno que tenga una mejor estética ya que quedó la foto del gato muy ampliada, por lo menos desde la computadora."* | **Aceptada para iteración futura (No crítica)** | Se reconoce como una observación estética válida en vista escritorio, aunque no afecta la comprensión ni el funcionamiento del comprobante; se priorizaron primero las correcciones funcionales y de flujo. |
| **Disgusto subjetivo con el nombre de la app:** *"No me gustó nada el nombre de la app."* | **Descartada** | Se consideró una preferencia estética subjetiva de severidad y criticidad baja; cambiar la identidad completa de marca no aporta valor funcional ni resuelve problemas de usabilidad. |
| **Botón impreciso ("quiero participar"):** *"Un botón que era de quiero participar creo que me movía al final de la página."* | **Descartada por falta de precisión** | El usuario no recordó con exactitud qué botón generó el comportamiento (no existe un botón llamado *"quiero participar"*). Si bien en un proyecto chico podría rastrearse manualmente, como criterio profesional en sistemas reales no conviene alterar flujos sin un reporte específico y reproducible. |
| **Comentario genérico ("Todo"):** | **Descartada** | Carece de detalle accionable o identificación de un problema concreto en la interfaz. |

---

## 7. Conclusiones

La evolución de **Buen Hogar** desde una maqueta estática hacia una aplicación web dinámica con datos en JSON, persistencia de estado, validaciones activas y despliegue público en GitHub Pages permitió verificar el flujo completo de adopción en condiciones reales de uso. La validación con 10 usuarios externos —mayoritariamente desde dispositivos móviles— arrojó métricas muy positivas (90% de finalización exitosa y promedios entre 4,3 y 4,7 sobre 5 en todos los criterios) y reveló un caso borde real propio de la navegación móvil (el botón "Atrás" tras finalizar el formulario) junto con una oportunidad de mejora en la claridad del campo de experiencia. Atender de forma inmediata esas observaciones con criterio técnico consolidó la usabilidad, la prevención de errores y la calidad final del producto.
