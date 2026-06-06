import { useState } from 'react'

export default function Sumadora() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [resultado, setResultado] = useState(null)

  const sumar = () => {
    const suma = parseFloat(a) + parseFloat(b)
    setResultado(suma)
  }

  return (
    <div className='page'>
      <h1>Sumadora</h1>
      <input type='number' placeholder='Numero 1' value={a} onChange={e => setA(e.target.value)} />
      <input type='number' placeholder='Numero 2' value={b} onChange={e => setB(e.target.value)} />
      <button onClick={sumar}>Sumar</button>
      {resultado !== null && (
        <div className='resultado'>Resultado: <strong>{resultado}</strong></div>
      )}
    </div>
  )
}