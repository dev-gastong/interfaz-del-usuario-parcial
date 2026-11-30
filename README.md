# Buen Hogar · Red de Refugios
### Portal de Adopción Responsable de Mascotas (Caso 3)
**Segundo Parcial Práctico: Diseño Prototipado y Desarrollo Web Responsive**  
*Materia: Interfaz del Usuario*

---

## 1. Clonar el Proyecto

Para clonar este repositorio en tu computadora local:

```bash
# Clonar mediante HTTPS
git clone https://github.com/dev-gastong/interfaz-del-usuario-parcial.git

```

*(O simplemente descarga y descomprime el archivo ZIP del proyecto en una carpeta de tu preferencia).*

---

## 2. Cómo Ejecutar el Proyecto

El sitio fue desarrollado puramente con **HTML5 y CSS3 nativo**, por lo que **no requiere instalación de dependencias, Node.js ni compilación**.

Tienes dos formas directas de ejecutarlo:

### Opción A (La más sencilla - Doble Clic):
1. Abre la carpeta del proyecto en tu explorador de archivos.
2. Haz doble clic en el archivo **`galeria.html`** (o clic derecho > *Abrir con* > tu navegador preferido: Chrome, Edge, Firefox, etc.).

### Opción B (Recomendada con Live Server en VS Code):
1. Abre la carpeta del proyecto en **Visual Studio Code** o **Antigravity IDE**.
2. Haz clic derecho sobre el archivo **`galeria.html`**.
3. Selecciona **"Open with Live Server"**.

---

## 3. Paso a Paso para Navegar el Flujo Completo

El proyecto cuenta con un flujo de navegación continuo, cerrado y 100% interactivo:

```
[galeria.html] 
      ↓ (Clic en "Hola, soy Luna" o tarjeta de Luna)
[ficha_luna.html]
      ↓ (Clic en "Quiero adoptar a Luna")
[datos_personales.html]  ← (Paso 1 del formulario)
      ↓ (Clic en "Guardar y continuar")
[vivienda.html]          ← (Paso 2 del formulario)
      ↓ (Clic en "Guardar y continuar")
[experiencia_y_revision.html] ← (Paso 3 y resumen de datos)
      ↓ (Clic en "Enviar postulación")
[confirmacion.html]      ← (Comprobante final y descarga)
      ↓ (Clic en "Volver al inicio")
[galeria.html]
```

### Detalle de cada pantalla:

1. **`galeria.html` (Página Principal y Catálogo):**
   - Explora la presentación institucional y el acceso rápido hacia el catálogo.
   - Utiliza la barra de filtros interactiva (especies, edades, tamaños y compatibilidades).
   - Haz clic en la tarjeta de **Luna** o en el banner superior *"Hola, soy Luna"* para acceder a su ficha técnica.

2. **`ficha_luna.html` (Ficha Detallada del Animal):**
   - Conoce la historia de rescate de Luna, su galería fotográfica con miniaturas y su estado sanitario completo (vacunación, castración y microchip).
   - Revisa los requisitos de cuidado en el hogar.
   - Haz clic en **"Quiero adoptar a Luna"** para iniciar la postulación.
   - *(Opcional)*: Puedes regresar al catálogo en cualquier momento mediante las migas de pan superiores.

3. **`datos_personales.html` (Formulario - Etapa 1):**
   - Primer paso del formulario guiado: datos de contacto, correo y teléfono con validaciones nativas de formato.
   - Haz clic en **"Guardar y continuar"** para avanzar a la siguiente etapa.
   - También puedes cancelar la postulación o regresar a la ficha de Luna mediante los accesos directos.

4. **`vivienda.html` (Formulario - Etapa 2):**
   - Selecciona el tipo de inmueble (piso, casa con jardín, etc.), el régimen de tenencia y la seguridad del entorno.
   - Observa la barra de progreso superior con el paso 1 ya completado (puedes hacer clic en él para volver y corregir).
   - Haz clic en **"Guardar y continuar"** para avanzar al paso final.

5. **`experiencia_y_revision.html` (Formulario - Etapa 3 y Revisión):**
   - Completa tu experiencia previa con mascotas.
   - Revisa el resumen global con los datos que cargaste en los pasos anteriores.
   - Cada bloque de resumen cuenta con su enlace **"Editar"** que te redirige a su respectivo formulario sin perder la coherencia del flujo.
   - Acepta los términos de adopción responsable y haz clic en **"Enviar postulación"**.

6. **`confirmacion.html` (Pantalla Final y Comprobante):**
   - Visualiza el mensaje de éxito y el comprobante digital con el código de seguimiento de la postulación (`BH-2026-0148`).
   - Haz clic en **"Descargar comprobante"** para abrir el diálogo de impresión con estilos optimizados para papel/PDF (`@media print`).
   - Haz clic en **"Volver al inicio"** para regresar a la galería principal.

---

## 4. Estructura del Proyecto

```text
parcial interfaz/
├── Assets/                        # Fotografías optimizadas de las mascotas
│   ├── luna_oficial_0.png         # Foto principal de Luna
│   ├── luna_oficial_1.png a 3.png # Miniaturas de la ficha de Luna
│   └── bruno.png, simon.png, etc. # Mascotas del catálogo general
├── css/                           # Hojas de estilo independientes y responsive
│   ├── galeria.css
│   ├── ficha_luna.css
│   ├── datos_personales.css
│   ├── vivienda.css
│   ├── experiencia_y_revision.css
│   └── confirmacion.css
├── data/                          # Fuente de datos estructurada
│   └── mascotas.json              # Base de datos JSON de las mascotas y refugios fueguinos
├── icons/                         # Íconos vectoriales SVG limpios y centralizados
├── js/                            # Lógica dinámica en JavaScript Vanilla
│   ├── galeria.js                 # Render dinámico del catálogo, filtrado reactivo y ordenamiento
│   ├── ficha.js                   # Carga por URL (?id=...) y carrusel interactivo de fotos
│   └── postulacion.js             # Wizard multi-paso, persistencia en sessionStorage y comprobante
├── index.html                     # Acceso directo y compatibilidad con GitHub Pages
├── galeria.html                   # Vista principal: Galería interactiva con filtros
├── ficha_luna.html                # Vista individual: Historia y estado sanitario
├── datos_personales.html          # Formulario Etapa 1
├── vivienda.html                  # Formulario Etapa 2
├── experiencia_y_revision.html    # Formulario Etapa 3 y Revisión en Vivo
├── confirmacion.html              # Confirmación de envío y comprobante imprimible
└── README.md                      # Instrucciones de ejecución y navegación

---

## 5. Dinamismo con JavaScript y Arquitectura JSON

### Almacenamiento y Estructura de Datos (`data/mascotas.json`)
La información de las mascotas ya no está hardcodeada en el HTML. Se centraliza en un archivo JSON que simula la respuesta de una API de refugios:
- Cada objeto contiene: `id`, `nombre`, `especie`, `sexo`, `edad`, `edadRango`, `tamano`, `compatibilidad`, `refugio`, `personalidad`, `foto`, `fotosGaleria`, `historia` y `requisitos`.
- **Compatibilidad Offline / CORS:** Para permitir que el proyecto funcione tanto bajo servidores web (`http://`, GitHub Pages) como directamente abriéndolo con doble clic (`file:///`), los scripts implementan un sistema resiliente con *fallback* automático.

### Persistencia del Formulario Wizard (`sessionStorage`)
Los 3 pasos del formulario se comunican dinámicamente utilizando la API nativa `window.sessionStorage`:
1. **`mascota_postulacion`:** Guarda la mascota que el usuario decidió adoptar. Las tarjetas laterales de los pasos 1, 2 y 3, así como el comprobante final, se adaptan a ella.
2. **`postulacion_paso1`:** Guarda nombre, apellido, correo, teléfono, fecha de nacimiento y ciudad. Si el usuario vuelve hacia atrás, sus datos se conservan.
3. **`postulacion_paso2`:** Guarda tipo de vivienda, tenencia, dirección, convivientes, tiempo a solas y seguridad del patio.
4. **`experiencia_y_revision.html`:** Lee los datos reales tipeados por el usuario y los inyecta en tiempo real en las tarjetas de revisión antes de enviar.
5. **`confirmacion.html`:** Genera un número de solicitud único (`BH-2026-XXXX`), muestra la fecha exacta actual y agradece de forma personalizada al solicitante con su nombre y correo.

---

## 6. Publicación en GitHub Pages (Paso a Paso)

Para que el proyecto esté online y accesible públicamente desde cualquier dispositivo:

1. **Crear el repositorio en GitHub:**
   - Inicia sesión en [GitHub](https://github.com).
   - Haz clic en el botón **New** (Nuevo repositorio).
   - Nómbralo (por ejemplo: `portal-adopcion-buen-hogar`).
   - Elige visibilidad **Public** y deja desmarcadas las opciones de README y .gitignore.
   - Haz clic en **Create repository**.

2. **Subir los archivos desde tu terminal:**
   ```bash
   cd "C:\Users\govin\Desktop\parcial interfaz"
   git init
   git add .
   git commit -m "Examen Final: Formularios interactivos, JS dinamico, JSON y ambientacion Tierra del Fuego"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/portal-adopcion-buen-hogar.git
   git push -u origin main
   ```

3. **Activar GitHub Pages:**
   - En tu repositorio de GitHub, entra en la pestaña **Settings** (Configuración).
   - En el menú lateral izquierdo, haz clic en **Pages**.
   - En **Build and deployment > Source**, selecciona **Deploy from a branch**.
   - En **Branch**, elige la rama `main` y la carpeta `/ (root)`.
   - Haz clic en **Save**.

4. **Acceder a la URL pública:**
   - Espera aproximadamente 1 a 2 minutos.
   - Refresca la página de Settings > Pages; verás un mensaje con tu enlace público:
     `https://TU_USUARIO.github.io/portal-adopcion-buen-hogar/`
   - Al ingresar, el archivo `index.html` redirigirá automáticamente a la galería con todas las imágenes, filtros y formularios funcionando al 100%.

```

