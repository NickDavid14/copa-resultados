export default function TabelaGrupo({ grupo, tabela }) {
  if (!tabela || tabela.length === 0) {
    return (
      <div className="cartao">
        <p className="mensagem-carregamento">
          Carregando classificação...
        </p>
      </div>
    );
  }

  return (
    <section className="cartao">
      <div className="cabecalho-cartao">
        <span className="losango-dourado">◆</span>
        <h2>Grupo {grupo}</h2>
      </div>

      <div className="tabela-container">
        <table className="tabela-classificacao">
          <thead>
            <tr>
              <th>#</th>
              <th>Seleção</th>
              <th>J</th>
              <th>P</th>
              <th>V</th>
              <th>E</th>
              <th>D</th>
              <th>GP</th>
              <th>GC</th>
              <th>SG</th>
            </tr>
          </thead>

          <tbody>
            {tabela.map((time, index) => (
              <tr key={time.sigla}>
                <td>
                  <span className="posicao">{index + 1}</span>
                </td>

                <td>
                  <div className="selecao-celula">
                    <img
                      src={time.bandeira}
                      alt={`Bandeira de ${time.selecao}`}
                    />

                    <strong>{time.selecao}</strong>
                  </div>
                </td>

                <td>{time.jogos}</td>
                <td className="destaque-pontos">{time.pontos}</td>
                <td>{time.vitorias}</td>
                <td>{time.empates}</td>
                <td>{time.derrotas}</td>
                <td>{time.golsPro}</td>
                <td>{time.golsContra}</td>
                <td className="destaque-saldo">
                  {time.saldoGols}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}