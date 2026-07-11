import { useEffect, useState } from "react";
import api from "../services/api";
import TabelaGrupo from "../components/TabelaGrupo";
import ListaPartidas from "../components/ListaPartidas";
import MataMata from "../components/MataMata";
import logoCopa from "../assets/Qatar.png";
import stadium from "../assets/stadium.png";
import Player from "../assets/Player.png";

const LOGO_COPA_URL = logoCopa;
const PLAYER_URL = Player;
const DECORACAO_URL = stadium;

export default function Home() {
  const [classificacao, setClassificacao] = useState(null);
  const [partidas, setPartidas] = useState([]);
  const [grupoSelecionado, setGrupoSelecionado] = useState("A");
  const [rodada, setRodada] = useState(1);
  const [paginaAtual, setPaginaAtual] = useState("grupos");

  const grupos = ["A", "B", "G"];

  useEffect(() => {
    api
      .get(`/selecoes/classificacao/${grupoSelecionado}`)
      .then((response) => {
        setClassificacao(response.data);
      })
      .catch((error) => {
        console.error("Erro ao buscar classificação:", error);
      });
  }, [grupoSelecionado]);

  useEffect(() => {
    api
      .get(`/partidas/rodada/${rodada}`)
      .then((response) => {
        setPartidas(response.data);
      })
      .catch((error) => {
        console.error("Erro ao buscar partidas:", error);
      });
  }, [rodada]);

  const imagemValida = (url) =>
    url && !url.startsWith("COLE_AQUI");

  return (
    <div className="site">
      <header className="topo">
        <div className="topo-conteudo">
          <div className="topo-logo">
            {imagemValida(LOGO_COPA_URL) ? (
              <img
                src={LOGO_COPA_URL}
                alt="Logo da Copa"
                className="logo-copa"
              />
            ) : (
              <div className="logo-placeholder">
                PNG
                <span>Logo da Copa</span>
              </div>
            )}
          </div>

          <div className="linha-dourada" />

          <div className="topo-textos">
            <p className="topo-etiqueta">
              Central de Resultados
            </p>

            <h1>Copa do Mundo 2026</h1>

            <p>
              Acompanhe jogos, placares e classificações
            </p>
          </div>

          <div className="topo-ilustracao">
            {imagemValida(PLAYER_URL) ? (
              <img
                src={PLAYER_URL}
                alt="Ilustração de jogador"
              />
            ) : (
              <div className="imagem-placeholder">
                Espaço para PNG do jogador
              </div>
            )}
          </div>
        </div>

        <div className="onda-inferior" />
      </header>

      <nav className="navegacao-principal">
        <button
          type="button"
          className={
            paginaAtual === "grupos"
              ? "botao-navegacao ativo"
              : "botao-navegacao"
          }
          onClick={() => setPaginaAtual("grupos")}
        >
          Fase de grupos
        </button>

        <button
          type="button"
          className={
            paginaAtual === "mata-mata"
              ? "botao-navegacao ativo"
              : "botao-navegacao"
          }
          onClick={() => setPaginaAtual("mata-mata")}
        >
          Ver mata-mata de 2022
        </button>
      </nav>

      {paginaAtual === "grupos" ? (
        <main className="conteudo-principal">
          <nav className="seletor-central">
            <span>Grupo:</span>

            {grupos.map((grupo) => (
              <button
                type="button"
                key={grupo}
                className={
                  grupoSelecionado === grupo
                    ? "botao-seletor ativo"
                    : "botao-seletor"
                }
                onClick={() =>
                  setGrupoSelecionado(grupo)
                }
              >
                {grupo}
              </button>
            ))}
          </nav>

          <div className="layout-dashboard">
            <div className="coluna-principal">
              <TabelaGrupo
                grupo={classificacao?.grupo}
                tabela={classificacao?.tabela}
              />

              <div className="seletor-rodada">
                <strong>Rodada:</strong>

                {[1, 2, 3].map((numero) => (
                  <button
                    type="button"
                    key={numero}
                    className={
                      rodada === numero
                        ? "botao-seletor ativo"
                        : "botao-seletor"
                    }
                    onClick={() => setRodada(numero)}
                  >
                    {numero}
                  </button>
                ))}
              </div>

              <ListaPartidas partidas={partidas} />
            </div>

            <aside className="barra-lateral">
              <div className="painel-lateral-superior">
                {imagemValida(LOGO_COPA_URL) ? (
                  <img
                    src={LOGO_COPA_URL}
                    alt="Logo da Copa"
                    className="logo-lateral"
                  />
                ) : (
                  <div className="logo-placeholder lateral">
                    PNG
                    <span>Logo da Copa</span>
                  </div>
                )}

                <div className="ornamento">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <div className="legenda">
                <h2>Legenda</h2>

                <div className="item-legenda">
                  <strong>J</strong>
                  <span>Jogos</span>
                </div>

                <div className="item-legenda">
                  <strong>P</strong>
                  <span>Pontos</span>
                </div>

                <div className="item-legenda">
                  <strong>V</strong>
                  <span>Vitórias</span>
                </div>

                <div className="item-legenda">
                  <strong>E</strong>
                  <span>Empates</span>
                </div>

                <div className="item-legenda">
                  <strong>D</strong>
                  <span>Derrotas</span>
                </div>

                <div className="item-legenda">
                  <strong>GP</strong>
                  <span>Gols Pró</span>
                </div>

                <div className="item-legenda">
                  <strong>GC</strong>
                  <span>Gols Contra</span>
                </div>

                <div className="item-legenda">
                  <strong>SG</strong>
                  <span>Saldo de Gols</span>
                </div>
              </div>

              <div className="painel-lateral-inferior">
                {imagemValida(DECORACAO_URL) ? (
                  <img
                    src={DECORACAO_URL}
                    alt="Decoração da Copa"
                  />
                ) : (
                  <div className="imagem-placeholder pequeno">
                    Espaço para PNG decorativo
                  </div>
                )}
              </div>
            </aside>
          </div>
        </main>
      ) : (
        <main className="conteudo-mata-mata">
          <MataMata />
        </main>
      )}

      <footer className="rodape">
        Central de Resultados — Projeto Fullstack 2026
      </footer>
    </div>
  );
}