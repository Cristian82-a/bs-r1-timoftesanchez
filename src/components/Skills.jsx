function Skills() {
  const habilidades = [
    { nombre: 'HTML', nivel: 90, color: 'bg-danger' },
    { nombre: 'CSS', nivel: 80, color: 'bg-primary' },
    { nombre: 'JavaScript', nivel: 65, color: 'bg-warning' },
    { nombre: 'React', nivel: 50, color: 'bg-info' },
    { nombre: 'Bootstrap', nivel: 75, color: 'bg-success' },
    { nombre: 'Git', nivel: 60, color: 'bg-dark' },
  ]

  return (
    <section id="habilidades" className="bg-light py-5">
      <div className="container">
        <h2 className="mb-4">Habilidades</h2>
        <div className="row g-4">
          {habilidades.map((habilidad) => (
            <div className="col-12 col-md-6" key={habilidad.nombre}>
              <div className="d-flex justify-content-between mb-1">
                <span className="fw-semibold">{habilidad.nombre}</span>
                <span className="text-secondary">{habilidad.nivel}%</span>
              </div>
              <div
                className="progress"
                role="progressbar"
                aria-label={`Nivel de ${habilidad.nombre}`}
                aria-valuenow={habilidad.nivel}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <div
                  className={`progress-bar ${habilidad.color}`}
                  style={{ width: `${habilidad.nivel}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills