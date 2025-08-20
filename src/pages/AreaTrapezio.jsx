import { useState } from 'react'

export default function AreaTrapezio() {
    const [baseMajor, setBaseMajor] = useState('')
    const [baseMenor, setBaseMenor] = useState('')
    const [altura, setAltura] = useState('')
    const [area, setArea] = useState(null)
    const [erro, setErro] = useState('')

    function calcular(e) {
        e.preventDefault()
        setErro('')
        const B = parseFloat(baseMajor)
        const b = parseFloat(baseMenor)
        const h = parseFloat(altura)

        if ([B, b, h].some((v) => Number.isNaN(v))) {
            setErro('Preencha todos os campos com números válidos.')
            setArea(null)
            return
        }
        if (B <= 0 || b <= 0 || h <= 0) {
            setErro('Todos os valores devem ser maiores que zero.')
            setArea(null)
            return
        }
        if (b > B) {
            setErro('A base menor não pode ser maior que a base maior.')
            setArea(null)
            return
        }
        const resultado = ((B + b) * h) / 2
        setArea(resultado.toFixed(2))
    }

    function limpar() {
        setBaseMajor('')
        setBaseMenor('')
        setAltura('')
        setArea(null)
        setErro('')
    }

    return (
        <section className="card">
            <h2>Exercicio 02 – Área do Trapézio</h2>
            <p>Fórmula: <code>A = (B + b) * h / 2</code></p>

            <form onSubmit={calcular} className="form-grid">
                <div>
                    <label htmlFor="baseMajor">Base major (B)</label>
                    <input
                        id="baseMajor"
                        type="number"
                        step="0.01"
                        value={baseMajor}
                        onChange={(e) => setBaseMajor(e.target.value)}
                        placeholder="Ex.: 10"
                    />
                </div>

                <div>
                    <label htmlFor="baseMenor">Base menor (b)</label>
                    <input
                        id="baseMenor"
                        type="number"
                        step="0.01"
                        value={baseMenor}
                        onChange={(e) => setBaseMenor(e.target.value)}
                        placeholder="Ex.: 6"
                    />
                </div>

                <div>
                    <label htmlFor="altura">Altura (h)</label>
                    <input
                        id="altura"
                        type="number"
                        step="0.01"
                        value={altura}
                        onChange={(e) => setAltura(e.target.value)}
                        placeholder="Ex.: 4"
                    />
                </div>

                <div className="full actions">
                    <button className="primary" type="submit">Calcular</button>
                    <button type="button" onClick={limpar}>Limpar</button>
                </div>
            </form>

            {erro && <div className="result"><strong>Erro:</strong> {erro}</div>}
            {area !== null && (
                <div className="result">
                    <div><strong>Área do trapézio:</strong> {area} unidades²</div>
                </div>
            )}
        </section>
    )
}