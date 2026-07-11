import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// GET /partidas
router.get("/", async (req, res) => {
  try {
    const partidas = await prisma.partida.findMany({
      include: {
        mandante: true,
        visitante: true,
      },
      orderBy: { rodada: "asc" },
    });

    res.json(partidas);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar partidas" });
  }
});

// GET /partidas/rodada/:numero
router.get("/rodada/:numero", async (req, res) => {
  try {
    const numero = parseInt(req.params.numero);

    if (isNaN(numero)) {
      return res.status(400).json({ erro: "Número da rodada inválido" });
    }

    const partidas = await prisma.partida.findMany({
      where: { rodada: numero },
      include: {
        mandante: true,
        visitante: true,
      },
      orderBy: { id: "asc" },
    });

    res.json(partidas);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar partidas da rodada" });
  }
});

// PATCH /partidas/:id/resultado
router.patch("/:id/resultado", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { golsMandante, golsVisitante } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({ erro: "ID inválido" });
    }

    if (
      typeof golsMandante !== "number" ||
      typeof golsVisitante !== "number"
    ) {
      return res.status(400).json({ erro: "Gols devem ser números" });
    }

    const partidaAtualizada = await prisma.partida.update({
      where: { id },
      data: {
        golsMandante,
        golsVisitante,
        realizada: true,
      },
      include: {
        mandante: true,
        visitante: true,
      },
    });

    res.json(partidaAtualizada);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ erro: "Partida não encontrada" });
    }

    res.status(500).json({ erro: "Erro ao atualizar resultado" });
  }
});

export default router;