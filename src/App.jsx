import { useState } from 'react'

export default function App() {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')
  const [resultado, setResultado] = useState(null)

  function calcularIMC() {
    const a = parseFloat(altura)
    const p = parseFloat(peso)

    if (!a || !p) return

    const imc = p / (a * a)

    let classificacao = ''
    let classe = ''

    if (imc < 18.5) {
      classificacao = 'Abaixo do peso'
      classe = 'baixo'
    } else if (imc < 24.9) {
      classificacao = 'Peso normal'
      classe = 'normal'
    } else if (imc < 29.9) {
      classificacao = 'Sobrepeso'
      classe = 'sobrepeso'
    } else if (imc < 34.9) {
      classificacao = 'Obesidade grau I'
      classe = 'obesidade1'
    } else if (imc < 39.9) {
      classificacao = 'Obesidade grau II'
      classe = 'obesidade2'
    } else {
      classificacao = 'Obesidade grau III (grave)'
      classe = 'obesidade3'
    }

    setResultado({
      imc: imc.toFixed(2),
      classificacao,
      classe
    })
  }

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>

      <input
        type="number"
        placeholder="Altura (ex: 1.75)"
        value={altura}
        onChange={e => setAltura(e.target.value)}
      />

      <input
        type="number"
        placeholder="Peso (kg)"
        value={peso}
        onChange={e => setPeso(e.target.value)}
      />

      <button onClick={calcularIMC}>Calcular</button>

      {resultado && (
        <div className={`resultado ${resultado.classe}`}>
          <p>IMC: {resultado.imc}</p>
          <p>{resultado.classificacao}</p>
        </div>
      )}
    </div>
  )
}
