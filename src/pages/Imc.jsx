import { useState } from 'react'

function classificarIMC(imc) {
  if (imc < 18.5) return 'Abaixo do peso'
  if (imc < 25) return 'Peso normal'
  if (imc < 30) return 'Sobrepeso'
  if (imc < 35) return 'Obesidade I'
  if (imc < 40) return 'Obesidade II'
  return 'Obesidade III'
}

export default function Imc() {
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState('')
  const [resultado, setResultado] = useState(null)
  const [erro, setErro] = useState('')

  function calcular(e) {
    e.preventDefault()
    setErro('')
    const p = parseFloat(peso)
    const a = parseFloat(altura)

    if (Number.isNaN(p) || Number.isNaN(a)) {
      setErro('Preencha peso e altura com números válidos.')
      setResultado(null)
      return
    }
    if (p <= 0 || a <= 0) {
      setErro('Valores devem ser maiores que zero.')
      setResultado(null)
      return
    }

    const imc = p / (a * a)
    const classificacao = classificarIMC(imc)
    setResultado({ imc: imc.toFixed(2), classificacao })
  }

  function limpar() {
    setPeso('')
    setAltura('')
    setResultado(null)
    setErro('')
  }

  return (
    <section className="card">
      <h2>Exercício 01 – IMC</h2>
      <p>Informe seu peso (kg) e altura (m) para calcular o IMC e exibir a classificação.</p>

      <form onSubmit={calcular} className="form-grid">
        <div>
          <label htmlFor="peso">Peso (kg)</label>
          <input
            id="peso"
            type="number"
            step="0.01"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            placeholder="Ex.: 70.5"
          />
        </div>

        <div>
          <label htmlFor="altura">Altura (m)</label>
          <input
            id="altura"
            type="number"
            step="0.01"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            placeholder="Ex.: 1.75"
          />
        </div>

        <div className="full actions">
          <button className="primary" type="submit">Calcular</button>
          <button type="button" onClick={limpar}>Limpar</button>
        </div>
      </form>

      {erro && <div className="result"><strong>Erro:</strong> {erro}</div>}

      {resultado && (
        <div className="result">
          <div><strong>IMC:</strong> {resultado.imc}</div>
          <div><strong>Classificação:</strong> {resultado.classificacao}</div>
        </div>
      )}
    </section>
  )
}