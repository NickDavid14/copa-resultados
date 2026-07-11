import trofeuCopa from "../assets/WC.png";

const LOGOS = {
  HOL: "https://flagcdn.com/nl.svg",
  USA: "https://flagcdn.com/us.svg",
  ARG: "https://flagcdn.com/ar.svg",
  AUS: "https://flagcdn.com/au.svg",
  FRA: "https://flagcdn.com/fr.svg",
  POL: "https://flagcdn.com/pl.svg",
  ENG: "https://flagcdn.com/gb.svg",
  SEN: "https://flagcdn.com/sn.svg",
  JPN: "https://flagcdn.com/jp.svg",
  CRO: "https://flagcdn.com/hr.svg",
  BRA: "https://flagcdn.com/br.svg",
  KOR: "https://flagcdn.com/kr.svg",
  MAR: "https://flagcdn.com/ma.svg",
  ESP: "https://flagcdn.com/es.svg",
  POR: "https://flagcdn.com/pt.svg",
  SUI: "https://flagcdn.com/ch.svg",
};

const TROFEU_URL = trofeuCopa;

const ladoEsquerdo = {
  oitavas: [
    {
      id: 1,
      time1: { nome: "Países Baixos", sigla: "HOL", gols: 3 },
      time2: { nome: "Estados Unidos", sigla: "USA", gols: 1 },
    },
    {
      id: 2,
      time1: { nome: "Argentina", sigla: "ARG", gols: 2 },
      time2: { nome: "Austrália", sigla: "AUS", gols: 1 },
    },
    {
      id: 3,
      time1: { nome: "Japão", sigla: "JPN", gols: 1 },
      time2: { nome: "Croácia", sigla: "CRO", gols: 1 },
      detalhe: "Croácia 3 x 1 nos pênaltis",
    },
    {
      id: 4,
      time1: { nome: "Brasil", sigla: "BRA", gols: 4 },
      time2: { nome: "Coreia do Sul", sigla: "KOR", gols: 1 },
    },
  ],

  quartas: [
    {
      id: 5,
      time1: { nome: "Países Baixos", sigla: "HOL", gols: 2 },
      time2: { nome: "Argentina", sigla: "ARG", gols: 2 },
      detalhe: "Argentina 4 x 3 nos pênaltis",
    },
    {
      id: 6,
      time1: { nome: "Croácia", sigla: "CRO", gols: 1 },
      time2: { nome: "Brasil", sigla: "BRA", gols: 1 },
      detalhe: "Croácia 4 x 2 nos pênaltis",
    },
  ],

  semifinal: [
    {
      id: 7,
      time1: { nome: "Argentina", sigla: "ARG", gols: 3 },
      time2: { nome: "Croácia", sigla: "CRO", gols: 0 },
    },
  ],
};

const ladoDireito = {
  oitavas: [
    {
      id: 8,
      time1: { nome: "França", sigla: "FRA", gols: 3 },
      time2: { nome: "Polônia", sigla: "POL", gols: 1 },
    },
    {
      id: 9,
      time1: { nome: "Inglaterra", sigla: "ENG", gols: 3 },
      time2: { nome: "Senegal", sigla: "SEN", gols: 0 },
    },
    {
      id: 10,
      time1: { nome: "Marrocos", sigla: "MAR", gols: 0 },
      time2: { nome: "Espanha", sigla: "ESP", gols: 0 },
      detalhe: "Marrocos 3 x 0 nos pênaltis",
    },
    {
      id: 11,
      time1: { nome: "Portugal", sigla: "POR", gols: 6 },
      time2: { nome: "Suíça", sigla: "SUI", gols: 1 },
    },
  ],

  quartas: [
    {
      id: 12,
      time1: { nome: "Inglaterra", sigla: "ENG", gols: 1 },
      time2: { nome: "França", sigla: "FRA", gols: 2 },
    },
    {
      id: 13,
      time1: { nome: "Marrocos", sigla: "MAR", gols: 1 },
      time2: { nome: "Portugal", sigla: "POR", gols: 0 },
    },
  ],

  semifinal: [
    {
      id: 14,
      time1: { nome: "França", sigla: "FRA", gols: 2 },
      time2: { nome: "Marrocos", sigla: "MAR", gols: 0 },
    },
  ],
};

const grandeFinal = {
  id: 15,
  time1: { nome: "Argentina", sigla: "ARG", gols: 3 },
  time2: { nome: "França", sigla: "FRA", gols: 3 },
  detalhe: "Argentina 4 x 2 nos pênaltis",
};

function Bandeira({ sigla, nome }) {
  const url = LOGOS[sigla];

  if (url) {
    return (
      <img
        className="mata-bandeira"
        src={url}
        alt={`Bandeira de ${nome}`}
      />
    );
  }

  return (
    <div className="mata-bandeira-placeholder">
      {sigla}
    </div>
  );
}

function Confronto({ partida }) {
  return (
    <article className="confronto-mata">
      <div className="mata-time">
        <Bandeira
          sigla={partida.time1.sigla}
          nome={partida.time1.nome}
        />

        <span>{partida.time1.nome}</span>
        <strong>{partida.time1.gols}</strong>
      </div>

      <div className="mata-time">
        <Bandeira
          sigla={partida.time2.sigla}
          nome={partida.time2.nome}
        />

        <span>{partida.time2.nome}</span>
        <strong>{partida.time2.gols}</strong>
      </div>

      {partida.detalhe && (
        <p className="mata-detalhe">
          {partida.detalhe}
        </p>
      )}
    </article>
  );
}

function ColunaFase({
  titulo,
  partidas,
  lado,
  classe,
}) {
  return (
    <section
      className={`fase-chave ${classe} fase-${lado}`}
    >
      <h3>{titulo}</h3>

      <div className="fase-lista">
        {partidas.map((partida) => (
          <div
            className="duelo-conector"
            key={partida.id}
          >
            <Confronto partida={partida} />
          </div>
        ))}
      </div>
    </section>
  );
}

function CentroFinal() {
  const trofeuValido =
    TROFEU_URL &&
    !TROFEU_URL.startsWith("../../assets/WC.png");

  return (
    <section className="centro-final">
      <p className="final-etiqueta">Grande final</p>

      <Confronto partida={grandeFinal} />

      <div className="campea">
        <span>CAMPEÃ</span>

        <Bandeira
          sigla="ARG"
          nome="Argentina"
        />

        <strong>Argentina</strong>
      </div>

      
        <img
          className="trofeu-imagem"
          src={TROFEU_URL}
          alt="Troféu da Copa do Mundo"
        />
      
    </section>
  );
}

export default function MataMata() {
  return (
    <section className="mata-mata">
      <div className="mata-cabecalho">
        <p>FIFA World Cup Qatar 2022</p>
        <h2>Mata-mata da Copa de 2022</h2>
        <span>O caminho até o título</span>
      </div>

      <div className="mata-scroll">
        <div className="chaveamento-simetrico">
          <div className="lado-chave lado-chave-esquerdo">
            <ColunaFase
              titulo="Oitavas"
              partidas={ladoEsquerdo.oitavas}
              lado="esquerdo"
              classe="coluna-oitavas"
            />

            <ColunaFase
              titulo="Quartas"
              partidas={ladoEsquerdo.quartas}
              lado="esquerdo"
              classe="coluna-quartas"
            />

            <ColunaFase
              titulo="Semifinal"
              partidas={ladoEsquerdo.semifinal}
              lado="esquerdo"
              classe="coluna-semifinal"
            />
          </div>

          <CentroFinal />

          <div className="lado-chave lado-chave-direito">
            <ColunaFase
              titulo="Semifinal"
              partidas={ladoDireito.semifinal}
              lado="direito"
              classe="coluna-semifinal"
            />

            <ColunaFase
              titulo="Quartas"
              partidas={ladoDireito.quartas}
              lado="direito"
              classe="coluna-quartas"
            />

            <ColunaFase
              titulo="Oitavas"
              partidas={ladoDireito.oitavas}
              lado="direito"
              classe="coluna-oitavas"
            />
          </div>
        </div>
      </div>
    </section>
  );
}