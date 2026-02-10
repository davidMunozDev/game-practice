import { NextResponse } from "next/server";
import gameService from "@/services/gameService";

/**
 * GET /api/games
 * Devuelve todos los juegos de la colección.
 */
export async function GET() {
  try {
    const games = await gameService.getAll();
    return NextResponse.json(games);
  } catch {
    return NextResponse.json(
      { error: "Error al obtener los juegos" },
      { status: 500 },
    );
  }
}

/**
 * POST /api/games
 * Crea un nuevo juego en la colección.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newGame = await gameService.create({ ...body, favorite: false });
    return NextResponse.json(newGame, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Error al crear el juego" },
      { status: 500 },
    );
  }
}
