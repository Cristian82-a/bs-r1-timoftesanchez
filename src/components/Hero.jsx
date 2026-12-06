function Hero() {
  return (
    <>
      <header id="inicio" className="bg-primary text-white py-5">
        <div className="container py-4">
          <div className="row align-items-center g-4">
            <div className="col-12 col-md-4 text-center">
              <img
                src="https://placehold.co/250x250?text=TS"
                alt="Foto de Timofte Sánchez"
                className="img-fluid rounded-circle border border-4 border-white shadow"
              />
            </div>
            <div className="col-12 col-md-8 text-center text-md-start">
              <h1 className="display-4 fw-bold">Timofte Sánchez</h1>
              <p className="lead mb-4">
                Estudiante de Desarrollo de Aplicaciones Web. Me gusta crear
                interfaces sencillas, accesibles y bien diseñadas.
              </p>
              <a href="#proyectos" className="btn btn-light btn-lg me-2">Ver proyectos</a>
              <a href="#contacto" className="btn btn-outline-light btn-lg">Contactar</a>
            </div>
          </div>
        </div>
      </header>

      <section id="sobre-mi" className="container py-5">
        <h2 className="mb-3">Sobre mí</h2>
        <p className="text-secondary">
          Estoy cursando el Grado Superior de Desarrollo de Aplicaciones Web en el Instituto IES L'ESTACIÓ. Trabajo con
          HTML, CSS, JavaScript y frameworks como React y Bootstrap, y me interesa
          especialmente el diseño responsive y la experiencia de usuario.
        </p>
      </section>
    </>
  )
}

export default Hero