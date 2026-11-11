## INTERFAZ DEL USUARIO

## Segundo Parcial Práctico: Diseño Prototipado y Desarrollo Web Responsive

## 1. Modalidad y Consigna General

El presente parcial es un trabajo práctico individual de resolución integral con una duración de 1 semana. A cada alumno se le asignará un caso práctico único mediante sorteo. La entrega consistirá en desarrollar una solución completa que abarque desde la etapa de prototipado visual en Figma hasta la maquetación y desarrollo web funcional e interactivo en HTML y CSS.

## Nota sobre el uso de Inteligencia Artificial:

Se permite el uso de herramientas de Inteligencia Artificial (asistentes de código, generadores de texto o prototipado). Sin embargo, la evaluación recaerá de forma estricta sobre la calidad técnica, refinamiento, pulido visual y usabilidad real del producto entregado. Un producto con navegación confusa, enlaces rotos, incoherencia estética o fallas de adaptación responsive no será considerado satisfactorio, independientemente del método o herramienta utilizado para su generación.

## 2. Aspectos Esperados y Criterios Técnico-Estructura

El producto final debe demostrar solvencia en las dos etapas del desarrollo de interfaz:

- Prototipado en Figma: Para el diseño en Figma pueden optar por desarrollar el prototipo en un tamaño a elección (ya sea versión Desktop o versión Mobile). El archivo debe incorporar componentes reutilizables, variantes de estado (por ejemplo: botones activo/inactivo, estados de error/éxito, tarjetas seleccionadas) y un flujo interactivo completo interconectado entre las distintas vistas.

- Maquetación HTML y CSS: El sitio web debe maquetarse respetando una estructura limpia y ordenada en HTML y CSS. En esta instancia el foco principal está en la maquetación y hojas de estilo; el uso de JavaScript NO es la idea ni el objetivo del proyecto, por lo que si alguien decide agregarlo para alguna funcionalidad puntual está bien, pero no se exigirá ni se castigará a quienes no lo incluyan.

- Responsive Design y Flujo de Navegación: A diferencia del prototipo en Figma, la página web final DEBE SER COMPLETAMENTE RESPONSIVE (adaptable tanto a pantallas de celular como de escritorio sin scroll horizontal ni elementos desordenados). El flujo de navegación debe ser cerrado y fluido: la interfaz debe permitir avanzar, retroceder, cancelar acciones o regresar a la pantalla principal sin que el usuario se pierda o quede atrapado en ningún punto.

- Aplicación Práctica de Heurísticas de Nielsen y Usabilidad: La interfaz debe hacer visible el estado del sistema mediante retroalimentación visual clara (efectos hover, estados focales, avisos de confirmación). Debe prevenir errores en formularios, mantener la consistencia gráfica en todas sus pantallas y facilitar el reconocimiento visual de elementos clave.


## 3. Entregables Obligatorios

- Enlace al proyecto de Figma (con permisos de lectura y prototipo funcional activo).

- Código fuente web (archivos HTML y CSS organizados en carpetas, o enlace a despliegue en GitHub Pages / Vercel).

- Documento síntesis (PDF o README) justificando la aplicación explícita de al menos tres (3) heurísticas de Nielsen en la solución.

## 4. Enunciados de los Casos Prácticos

A continuación se detallan los 10 casos prácticos. Cada estudiante deberá desarrollar el enunciado correspondiente a su asignación por sorteo, definiendo libremente la identidad de marca, el nombre y la estética visual de la plataforma.

## Nota sobre el alcance de las soluciones:

Los requerimientos específicos detallados en cada caso práctico representan la funcionalidad mínima indispensable que debe resolver el sistema. Es responsabilidad del estudiante diseñar e implementar todas las pantallas intermedias, estados y elementos de interfaz adicionales que considere necesarios (menús de navegación, botones de regreso, avisos de confirmación, etc.) para garantizar un flujo de usuario completo, coherente, pulido y sin fricciones.

## Caso 1: Sistema de Gestor de Turnos Médicos Online

Contexto: Un centro de salud necesita optimizar la atención de sus pacientes implementando una plataforma web para la reserva rápida de turnos médicos y el seguimiento de citas programadas.

## Requerimientos funcionales específicos:

- Buscador y filtro avanzado: Permitir al usuario seleccionar especialidad médica, profesional de la salud y fecha/rango horario deseado con indicación clara de disponibilidad.

- Flujo de reserva y confirmación: Formulario de datos del paciente, resumen detallado de la cita elegida y pantalla final de confirmación con opción de guardado de comprobante.

- Gestión de citas 'Mis Turnos': Panel donde el usuario pueda visualizar sus turnos activos e históricos, incorporando opciones para reprogramar o cancelar una cita con confirmación modal de seguridad.

## Caso 2: Plataforma de Menú y Pedidos de Restaurante / Café

Contexto: Un establecimiento gastronómico requiere un menú digital interactivo adaptado tanto para clientes que consumen dentro del local (pedidos en mesa) como para aquellos que solicitan retiro en puerta.

## Requerimientos funcionales específicos:

- Catálogo de productos organizado: Navegación por categorías (entradas, platos principales, postres, bebidas, opciones vegetarianas/celíacas) con buscador por nombre.


- Detalle de producto y personalización: Ventana o sección de producto que permita modificar cantidades, seleccionar aclaraciones o agregados y añadir al pedido.

- Resumen de pedido y selección de modalidad: Carrito donde se calcule el total en tiempo real, selección de modalidad (número de mesa o retiro en local) y flujo de confirmación.

## Caso 3: Portal de Adopción Responsable de Mascotas

Contexto: Una red de refugios de animales busca una plataforma web para dar visibilidad a las mascotas rescatadas en busca de un hogar y gestionar de forma ordenada las solicitudes de adopción.

## Requerimientos funcionales específicos:

- Galería interactiva de mascotas: Listado con tarjetas informativas y filtros según especie (perro/gato), edad, tamaño y nivel de compatibilidad con otros animales o niños.

- Ficha detallada del animal: Pantalla individual que presente historia del rescate, galería de fotos, estado sanitario (vacunas, castración) y requisitos particulares de cuidado.

- Formulario de postulación a adopción: Formulario por etapas para recopilar datos del adoptante, tipo de vivienda y experiencia previa, incluyendo retroalimentación visual al enviar.

## Caso 4: Sistema de Reserva de Espacios de Coworking

Contexto: Una empresa de alquiler de espacios de trabajo requiere una aplicación web que permita a profesionales independientes y empresas reservar escritorios o salas de reunión por horas o jornadas.

## Requerimientos funcionales específicos:

- Catálogo de espacios: Filtrado según tipología (escritorio individual, oficina privada, sala de reuniones) especificando capacidad máxima y equipamiento disponible.

- Selector de fecha, horario y cotización: Calendario interactivo donde el usuario defina la duración de uso y la tarifa se actualice automáticamente en función del tiempo acumulado.

- Pase digital de acceso: Pantalla de confirmación del alquiler que genere un pase digital con código de reserva, ubicación del puesto asignado y normativas del espacio.

## Caso 5: Plataforma de Venta de Entradas para Eventos Culturales

Contexto: Una productora de eventos locales necesita una web para la difusión de recitales, espectáculos teatrales y conferencias, permitiendo la compra ágil de entradas digitales.

## Requerimientos funcionales específicos:

- Cartelera de eventos: Pantalla principal con destacados, buscador y filtros por fecha, tipo de espectáculo o ubicación geográfica del recinto.

- Selección de zonas y cantidades: Interfaz gráfica que permita elegir el sector (platea, campo, palco), la cantidad de entradas deseada y visualizar el costo subtotal.

- Checkout y comprobante de compra: Proceso de checkout guiado con temporizador visual de reserva, resumen de compra e interfaz final que muestre la entrada digital generada.


## Caso 6: Sistema de Alquiler de Canchas Deportivas

Contexto: Un complejo deportivo requiere un sistema web centralizado para que los usuarios puedan consultar la disponibilidad de canchas de fútbol, pádel y básquet e independizar la reserva de turnos.

## Requerimientos funcionales específicos:

- Buscador por deporte y superficie: Filtros que permitan seleccionar la disciplina deseada, tipo de suelo (sintético, césped natural, techada) y fecha elegida.

- Grilla horaria interactiva: Visualización clara de los turnos del día para cada cancha con estados visuales diferenciados (disponible, reservado, no disponible).

- Reserva y seña de confirmación: Proceso de selección de turno, indicación del monto de seña a abonar y comprobante final con reglas de cancelación y ubicación del complejo.

## Caso 7: Plataforma de Alquiler de Vehículos y Carsharing

Contexto: Una agencia de movilidad urbana necesita una solución web para que los usuarios puedan alquilar vehículos por día o fin de semana, seleccionando puntos de retiro y devolución.

## Requerimientos funcionales específicos:

- Buscador de disponibilidad: Selector de fechas, horas y puntos geográficos de recogida y entrega del vehículo.

- Catálogo filtrable de flota: Muestra de vehículos ordenados por categoría (económico, SUV, utilitario, eléctrico) indicando transmisión, capacidad de pasajeros y equipamiento.

- Configuración de reserva y opcionales: Pantalla de resumen donde se agreguen adicionales (cobertura total, GPS, silla infantil) actualizando el importe total antes de confirmar.

## Caso 8: Marketplace de Cursos y Talleres Cortos

Contexto: Una academia capacitadora busca un portal web comercial donde los interesados puedan explorar, comparar e inscribirse en cursos y talleres presenciales o virtuales.

## Requerimientos funcionales específicos:

- Explorador de talleres: Menú estructurado por áreas temáticas (tecnología, artes, diseño, oficios) con tarjetas que muestren duración, modalidad y costo.

- Ficha técnica del curso: Detalle con el programa de contenidos, información del cuerpo docente, fechas de cursada, cupos disponibles y requisitos previos.

- Inscripción y confirmación de vacante: Formulario de matriculación del estudiante con opciones de pago y pantalla final con accesos al aula o instrucciones de inicio.


## Caso 9: Portal de Servicios Profesional y Clasificados de Oficios

Contexto: Una plataforma digital busca conectar a usuarios del hogar con profesionales independientes de diferentes oficios (plomería, electricidad, pintura, gas) para solicitar presupuestos.

## Requerimientos funcionales específicos:

- Directorio de profesionales: Buscador por rubro de servicio y zona geográfica, visualizando listado de prestadores con valoración media por estrellas.

- Perfil profesional: Ficha con galería de trabajos previos realizados, opiniones de otros usuarios, zona de cobertura y tarifas orientativas de visita.

- Solicitud de presupuesto: Formulario guiado donde el cliente describa el problema o trabajo requerido, adjunte detalles y reciba confirmación de mensaje enviado al profesional.

## Caso 10: Sistema de Gestión de Voluntariado y Donaciones ONG

Contexto: Una organización sin fines de lucro requiere una plataforma web para difundir sus causas activas, registrar nuevos voluntarios y gestionar campañas de donación de materiales.

## Requerimientos funcionales específicos:

- Muestra de proyectos e impacto: Listado de campañas comunitarias activas con barras de progreso visual respecto a la meta de insumos o recursos requeridos.

- Registro de voluntarios: Formulario parametrizado para postulantes a voluntariado, indicando disponibilidad de días/horarios, áreas de interés y datos de contacto.

- Gestión de donaciones y agradecimiento: Interfaz para coordinar donación de insumos o aportes, finalizando con un resumen del impacto estimado y certificado de agradecimiento.
