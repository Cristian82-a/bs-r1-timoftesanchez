import ProjectCard from './ProjectCard.jsx'

function Projects() {
  const proyectos = [
    {
      id: 1,
      titulo: 'TitaniumComponents',
      descripcion: 'Diseño en Figma de una tienda online de componentes de hardware y PCs a medida.',
      imagen: 'https://placehold.co/600x400?text=TitaniumComponents',
      tecnologias: ['Figma', 'UX/UI'],
      enlace: 'https://github.com/Cristian82-a',
    },
    {
      id: 2,
      titulo: 'Web de una cafetería',
      descripcion: 'Página principal de una cafetería con carta, horarios y ubicación.',
      imagen: 'https://placehold.co/600x400?text=Cafeteria',
      tecnologias: ['Vue.js', 'Bootstrap'],
      enlace: 'https://github.com/Cristian82-a',
    },
    {
      id: 3,
      titulo: 'Ficha de producto',
      descripcion: 'Página de un producto tecnológico al estilo de una tienda online.',
      imagen: 'https://placehold.co/600x400?text=Producto',
      tecnologias: ['React', 'Tailwind'],
      enlace: 'https://github.com/Cristian82-a',
    },
  ]

  return (
    <section id="proyectos" className="container py-5">
      <h2 className="mb-4">Proyectos</h2>
      <div className="row g-4">
        {proyectos.map((proyecto) => (
          <div className="col-12 col-md-6 col-lg-4" key={proyecto.id}>
            <ProjectCard proyecto={proyecto} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects