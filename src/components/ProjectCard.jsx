function ProjectCard({ proyecto }) {
  return (
    <div className="card h-100 shadow-sm">
      <img src={proyecto.imagen} className="card-img-top" alt={`Captura del proyecto ${proyecto.titulo}`} />
      <div className="card-body d-flex flex-column">
        <h3 className="card-title h5">{proyecto.titulo}</h3>
        <p className="card-text text-secondary">{proyecto.descripcion}</p>
        <div className="mb-3">
          {proyecto.tecnologias.map((tec) => (
            <span className="badge text-bg-secondary me-1" key={tec}>{tec}</span>
          ))}
        </div>
        <a href={proyecto.enlace} className="btn btn-primary mt-auto" target="_blank" rel="noopener noreferrer">
          Ver proyecto
        </a>
      </div>
    </div>
  )
}

export default ProjectCard