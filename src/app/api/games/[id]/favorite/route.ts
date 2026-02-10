import { NextResponse } from "next/server";
import gameService from "@/services/gameService";

/**
 * PATCH /api/games/[id]/favorite
 * Alterna el estado de favorito de un juego.
 */
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const game = await gameService.getById(Number(params.id));
    const updatedGame = await gameService.toggleFavorite(
      Number(params.id),
      game.favorite,
    );
    return NextResponse.json(updatedGame);
  } catch {
    return NextResponse.json(
      { error: "Error al cambiar favorito" },
      { status: 500 },
    );
  }
}
