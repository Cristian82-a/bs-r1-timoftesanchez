# BS-R1 · Portfolio personal con React y Bootstrap

Portfolio personal de una sola página, creado con **React** (Vite) y **Bootstrap 5.3.8**. Incluye navegación, presentación, habilidades, proyectos y contacto, con diseño responsive para móvil, tablet y escritorio.

Ejercicio BS-R1 de la Tarea 1 (Nivel fácil) del módulo Diseño de Interfaces Web · IES L'Estació.

## Tecnologías

- React + Vite
- Bootstrap 5.3.8 (CSS y JavaScript bundle)
- Git y GitHub

## Instalación y ejecución

Necesitas tener instalado Node.js (versión LTS).

```bash
git clone https://github.com/Cristian82-a/bs-r1-timoftesanchez.git
cd bs-r1-timoftesanchez
npm install
npm run dev
```

Después abre en el navegador la dirección que aparece en la terminal (normalmente `http://localhost:5173`).

## Estructura de componentes

```
src/
├── components/
│   ├── Navbar.jsx       → Barra de navegación que se pliega en móvil
│   ├── Hero.jsx         → Cabecera con foto, nombre, frase y sección "Sobre mí"
│   ├── Skills.jsx       → Barras de progreso generadas desde un array
│   ├── Projects.jsx     → Sección de proyectos: array de datos y .map()
│   ├── ProjectCard.jsx  → Tarjeta de un proyecto (recibe los datos por props)
│   └── Footer.jsx       → Contacto, redes sociales y año actual
├── App.jsx              → Componente principal que une todas las secciones
└── main.jsx             → Punto de entrada: importa Bootstrap y monta la app
```

**Paso de datos:** `Projects.jsx` contiene el array de proyectos y pasa cada uno a `ProjectCard` mediante props (`<ProjectCard proyecto={proyecto} />`).

**Responsive:** se usa la rejilla de Bootstrap (`container`, `row`, `col-12 col-md-6 col-lg-4`) y utilidades de espaciado y color. No hay CSS propio, salvo el ancho de las barras de progreso, que se indica con `style` porque depende de los datos.

## Uso de inteligencia artificial y recursos externos

- El código se ha desarrollado con ayuda de un asistente de IA (Claude, de Anthropic), que ha guiado los pasos y propuesto la estructura y el código de los componentes. Lo he revisado, adaptado (textos, datos personales y niveles) y comprendo su funcionamiento.
- Las imágenes son marcadores de posición de [placehold.co](https://placehold.co).
- Documentación consultada: [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/) y [React](https://react.dev).

## Autor

Timofte Sánchez · [critimsan@alu.edu.gva.es](mailto:critimsan@alu.edu.gva.es)