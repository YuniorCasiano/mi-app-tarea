import { useState } from 'react'

export default function Multiplicar() {
  const [numero, setNumero] = useState('')
  const [tabla, setTabla] = useState([])

  const generar = () => {
    const n = parseInt(numero)
    if (isNaN(n)) return
    const filas = []
    for (let i = 1; i <= 13; i++) {
      filas.push({ i, resultado: n * i })
    }
    setTabla(filas)
  }

  return (
    <div className='page'>
      <h1>Tabla de Multiplicar</h1>
      <input type='number' placeholder='Ingresa un numero' value={numero} onChange={e => setNumero(e.target.value)} />
      <button onClick={generar}>Generar</button>
      {tabla.length > 0 && (
        <table>
          <tbody>
            {tabla.map(({ i, resultado }) => (
              <tr key={i}>
                <td>{numero} x {i}</td>
                <td>= {resultado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}