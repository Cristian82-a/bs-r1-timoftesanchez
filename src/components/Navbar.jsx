function Navbar() {
  const enlaces = [
    { texto: 'Inicio', href: '#inicio' },
    { texto: 'Sobre mí', href: '#sobre-mi' },
    { texto: 'Habilidades', href: '#habilidades' },
    { texto: 'Proyectos', href: '#proyectos' },
    { texto: 'Contacto', href: '#contacto' },
  ]

  return (
    <nav className="navbar navbar-expand-lg bg-dark sticky-top" data-bs-theme="dark">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#inicio">Timofte Sánchez</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Abrir menú de navegación"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav ms-auto">
            {enlaces.map((enlace) => (
              <li className="nav-item" key={enlace.href}>
                <a className="nav-link" href={enlace.href}>{enlace.texto}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar