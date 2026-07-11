import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// GET /selecoes
router.get("/", async (req, res) => {
  try {
    const selecoes = await prisma.selecao.findMany({
      orderBy: [
        { grupo: "asc" },
        { nome: "asc" },
      ],
    });

    res.json(selecoes);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar seleções" });
  }
});

// GET /selecoes/grupo/:letra
router.get("/grupo/:letra", async (req, res) => {
  try {
    const letra = req.params.letra.toUpperCase();

    const selecoes = await prisma.selecao.findMany({
      where: { grupo: letra },
      orderBy: { nome: "asc" },
    });

    if (selecoes.length === 0) {
      return res.status(404).json({ erro: "Grupo não encontrado" });
    }

    res.json(selecoes);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar grupo" });
  }
});

// GET /selecoes/classificacao/:grupo
router.get("/classificacao/:grupo", async (req, res) => {
  try {
    const grupo = req.params.grupo.toUpperCase();

    const selecoes = await prisma.selecao.findMany({
      where: { grupo },
    });

    if (selecoes.length === 0) {
      return res.status(404).json({ erro: "Grupo não encontrado" });
    }

    const idsSelecoes = selecoes.map((selecao) => selecao.id);

    const partidas = await prisma.partida.findMany({
      where: {
        realizada: true,
        OR: [
          { mandanteId: { in: idsSelecoes } },
          { visitanteId: { in: idsSelecoes } },
        ],
      },
    });

    const tabela = selecoes.map((selecao) => {
      let jogos = 0;
      let pontos = 0;
      let vitorias = 0;
      let empates = 0;
      let derrotas = 0;
      let golsPro = 0;
      let golsContra = 0;

      for (const partida of partidas) {
        const ehMandante = partida.mandanteId === selecao.id;
        const ehVisitante = partida.visitanteId === selecao.id;

        if (!ehMandante && !ehVisitante) continue;

        jogos++;

        const golsFeitos = ehMandante
          ? partida.golsMandante
          : partida.golsVisitante;

        const golsSofridos = ehMandante
          ? partida.golsVisitante
          : partida.golsMandante;

        golsPro += golsFeitos;
        golsContra += golsSofridos;

        if (golsFeitos > golsSofridos) {
          vitorias++;
          pontos += 3;
        } else if (golsFeitos === golsSofridos) {
          empates++;
          pontos += 1;
        } else {
          derrotas++;
        }
      }

      return {
        selecao: selecao.nome,
        sigla: selecao.sigla,
        bandeira: selecao.bandeira,
        jogos,
        pontos,
        vitorias,
        empates,
        derrotas,
        golsPro,
        golsContra,
        saldoGols: golsPro - golsContra,
      };
    });

    tabela.sort((a, b) => {
      if (b.pontos !== a.pontos) return b.pontos - a.pontos;
      if (b.saldoGols !== a.saldoGols) return b.saldoGols - a.saldoGols;
      return b.golsPro - a.golsPro;
    });

    res.json({ grupo, tabela });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao calcular classificação" });
  }
});

export default router;