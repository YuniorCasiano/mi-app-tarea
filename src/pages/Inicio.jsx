export default function Inicio() {
  return (
    <div className='page'>
      <h1>Pagina Inicial</h1>
      <img src='/foto.jpg' alt='Foto de perfil' className='foto-perfil' />
      <div className='info-item'><span>Nombre:</span> Angel Yunior</div>
      <div className='info-item'><span>Apellido:</span> Casiano Silvestre</div>
      <div className='info-item'><span>Matricula:</span> 20240261</div>
      <div className='info-item'><span>Correo:</span> 20240261@itla.edu.do</div>
      <div className='info-item'><span>Institucion:</span> ITLA</div>
    </div>
  )
}