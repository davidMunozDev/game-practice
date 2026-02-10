import { z } from "zod";

/**
 * Interfaz que representa un videojuego en la colección.
 */
export interface Game {
  id?: number;
  title: string;
  platform: string;
  genre: string;
  releaseDate: string;
  coverUrl?: string;
  description?: string;
  favorite: boolean;
}

/**
 * Géneros disponibles para clasificar juegos.
 */
export const GENRES = [
  "Acción",
  "Aventura",
  "RPG",
  "Plataformas",
  "Deportes",
  "Estrategia",
  "Simulación",
  "Terror",
  "Puzzle",
  "Carreras",
] as const;

/**
 * Plataformas disponibles para clasificar juegos.
 */
export const PLATFORMS = [
  "PC",
  "PlayStation 5",
  "PlayStation 4",
  "Xbox Series X/S",
  "Xbox One",
  "Nintendo Switch",
  "Mobile",
] as const;

/**
 * Esquema de validación Zod para el formulario de juego.
 * Define las reglas de validación para cada campo.
 */
export const gameSchema = z.object({
  title: z
    .string()
    .min(1, "El título es obligatorio")
    .min(2, "El título debe tener al menos 2 caracteres")
    .max(100, "El título no puede superar los 100 caracteres"),
  platform: z.string().min(1, "Selecciona una plataforma"),
  genre: z.string().min(1, "Selecciona un género"),
  releaseDate: z
    .string()
    .min(1, "La fecha de lanzamiento es obligatoria")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Formato de fecha inválido (AAAA-MM-DD)")
    .refine((date) => {
      const d = new Date(date);
      return !isNaN(d.getTime());
    }, "La fecha introducida no es válida"),
  coverUrl: z
    .string()
    .url("La URL de la carátula no es válida")
    .or(z.literal(""))
    .optional(),
  description: z
    .string()
    .max(1000, "La descripción no puede superar los 1000 caracteres")
    .optional(),
  favorite: z.boolean(),
});

/** Tipo inferido del esquema Zod para el formulario */
export type GameFormData = z.infer<typeof gameSchema>;
