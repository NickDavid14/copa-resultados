export default function ListaPartidas({ partidas }) {
  if (!partidas || partidas.length === 0) {
    return (
      <section className="cartao">
        <p className="mensagem-carregamento">
          Carregando partidas...
        </p>
      </section>
    );
  }

  return (
    <section className="cartao">
      <div className="cabecalho-cartao">
        <span className="icone-bola">⚽</span>
        <h2>Partidas</h2>
      </div>

      <div className="lista-partidas">
        {partidas.map((partida) => (
          <article className="linha-partida" key={partida.id}>
            <div className="equipe mandante">
              <strong>{partida.mandante.nome}</strong>

              <img
                src={partida.mandante.bandeira}
                alt={`Bandeira de ${partida.mandante.nome}`}
              />
            </div>

            <div className="placar">
              {partida.realizada
                ? `${partida.golsMandante} x ${partida.golsVisitante}`
                : "VS"}
            </div>

            <div className="equipe visitante">
              <img
                src={partida.visitante.bandeira}
                alt={`Bandeira de ${partida.visitante.nome}`}
              />

              <strong>{partida.visitante.nome}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}