import { Game } from "@/types/game";

/** URL base del JSON Server */
const JSON_SERVER_URL = "http://localhost:3001/games";

/**
 * Servicio que centraliza todas las operaciones CRUD
 * contra la API REST de juegos (JSON Server).
 */
const gameService = {
  /**
   * Obtiene todos los juegos de la colección.
   */
  async getAll(): Promise<Game[]> {
    const res = await fetch(JSON_SERVER_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("Error al obtener los juegos");
    return res.json();
  },

  /**
   * Obtiene un juego por su ID.
   */
  async getById(id: number): Promise<Game> {
    const res = await fetch(`${JSON_SERVER_URL}/${id}`, { cache: "no-store" });
    if (!res.ok) throw new Error("Juego no encontrado");
    return res.json();
  },

  /**
   * Crea un nuevo juego en la colección.
   */
  async create(game: Omit<Game, "id">): Promise<Game> {
    const res = await fetch(JSON_SERVER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(game),
    });
    if (!res.ok) throw new Error("Error al crear el juego");
    return res.json();
  },

  /**
   * Actualiza un juego existente.
   */
  async update(id: number, game: Partial<Game>): Promise<Game> {
    const res = await fetch(`${JSON_SERVER_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(game),
    });
    if (!res.ok) throw new Error("Error al actualizar el juego");
    return res.json();
  },

  /**
   * Elimina un juego de la colección.
   */
  async delete(id: number): Promise<void> {
    const res = await fetch(`${JSON_SERVER_URL}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Error al eliminar el juego");
  },

  /**
   * Alterna el estado de favorito de un juego.
   */
  async toggleFavorite(id: number, currentStatus: boolean): Promise<Game> {
    const res = await fetch(`${JSON_SERVER_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ favorite: !currentStatus }),
    });
    if (!res.ok) throw new Error("Error al cambiar favorito");
    return res.json();
  },
};

export default gameService;
