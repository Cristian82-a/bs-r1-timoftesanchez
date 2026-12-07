function Footer() {
  const anioActual = new Date().getFullYear()

  const redes = [
    { nombre: 'GitHub', url: 'https://github.com/Cristian82-a' },
    { nombre: 'LinkedIn', url: 'https://www.linkedin.com' },
    { nombre: 'Correo', url: 'mailto:critimsan@alu.edu.gva.es' },
  ]

  return (
    <footer id="contacto" className="bg-dark text-white py-5">
      <div className="container text-center">
        <h2 className="h4 mb-3">Contacto</h2>
        <p className="text-white-50 mb-2">¿Quieres hablar de un proyecto? Escríbeme o sígueme en mis redes.</p>
        <p className="mb-4">
          <a href="mailto:critimsan@alu.edu.gva.es" className="link-light">critimsan@alu.edu.gva.es</a>
        </p>
        <ul className="list-inline mb-4">
          {redes.map((red) => (
            <li className="list-inline-item" key={red.nombre}>
              <a
                href={red.url}
                className="btn btn-outline-light m-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                {red.nombre}
              </a>
            </li>
          ))}
        </ul>
        <p className="small text-white-50 mb-0">© {anioActual} Timofte Sánchez · Hecho con React y Bootstrap</p>
      </div>
    </footer>
  )
}

export default Footer