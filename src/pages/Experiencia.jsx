export default function Experiencia() {
  return (
    <div className='page'>
      <h1>Experiencia Personal</h1>
      <p style={{ fontSize: '14px', marginBottom: '16px', color: '#555' }}>
        Video explicando mi experiencia realizando esta tarea.
      </p>
      <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
        <iframe
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
          src='https://www.youtube.com/embed/z4NwGsg17M4'
          title='Experiencia Personal'
          allowFullScreen
        />
      </div>
    </div>
  )
}