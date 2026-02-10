import { NextResponse } from "next/server";
import gameService from "@/services/gameService";

/**
 * GET /api/games/[id]
 * Devuelve los detalles de un juego concreto.
 */
export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const game = await gameService.getById(Number(params.id));
    return NextResponse.json(game);
  } catch {
    return NextResponse.json({ error: "Juego no encontrado" }, { status: 404 });
  }
}

/**
 * PUT /api/games/[id]
 * Actualiza un juego existente.
 */
export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const body = await request.json();
    const updatedGame = await gameService.update(Number(params.id), body);
    return NextResponse.json(updatedGame);
  } catch {
    return NextResponse.json(
      { error: "Error al actualizar el juego" },
      { status: 500 },
    );
  }
}

/**
 * DELETE /api/games/[id]
 * Elimina un juego de la colección.
 */
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    await gameService.delete(Number(params.id));
    return NextResponse.json({ message: "Juego eliminado correctamente" });
  } catch {
    return NextResponse.json(
      { error: "Error al eliminar el juego" },
      { status: 500 },
    );
  }
}
