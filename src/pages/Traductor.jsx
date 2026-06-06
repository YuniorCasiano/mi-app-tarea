import { useState } from 'react'

const unidades = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
  'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciseis', 'diecisiete', 'dieciocho', 'diecinueve']
const decenas = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa']
const centenas = ['', 'cien', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos']

function convertir(n) {
  if (n === 1000) return 'mil'
  if (n === 100) return 'cien'
  if (n < 20) return unidades[n]
  if (n < 100) {
    const d = Math.floor(n / 10)
    const u = n % 10
    if (n >= 20 && n < 30) return u === 0 ? 'veinte' : 'veinti' + unidades[u]
    return u === 0 ? decenas[d] : decenas[d] + ' y ' + unidades[u]
  }
  if (n < 1000) {
    const c = Math.floor(n / 100)
    const resto = n % 100
    if (resto === 0) return centenas[c]
    return (c === 1 ? 'ciento' : centenas[c]) + ' ' + convertir(resto)
  }
  return ''
}

export default function Traductor() {
  const [numero, setNumero] = useState('')
  const [resultado, setResultado] = useState(null)
  const [error, setError] = useState('')

  const traducir = () => {
    const n = parseInt(numero)
    if (isNaN(n) || n < 1 || n > 1000) {
      setError('Ingresa un numero entre 1 y 1000')
      setResultado(null)
      return
    }
    setError('')
    setResultado(convertir(n))
  }

  return (
    <div className='page'>
      <h1>Traductor de Numeros</h1>
      <input type='number' placeholder='Numero del 1 al 1000' value={numero} onChange={e => setNumero(e.target.value)} min='1' max='1000' />
      <button onClick={traducir}>Traducir</button>
      {error && <div className='resultado' style={{color:'red'}}>{error}</div>}
      {resultado && (
        <div className='resultado'>
          <strong>{numero}</strong> en letras: <strong>{resultado}</strong>
        </div>
      )}
    </div>
  )
}