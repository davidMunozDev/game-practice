"use client";

import { Game } from "@/types/game";
import GameCard from "./GameCard";
import { Box, Typography } from "@mui/material";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";

interface GameListProps {
  games: Game[];
  onToggleFavorite: (id: number, favorite: boolean) => void;
  onDelete: (id: number) => void;
  emptyMessage?: string;
}

/**
 * Componente que renderiza una cuadrícula responsiva de tarjetas de juego.
 * Muestra un mensaje vacío cuando no hay juegos.
 */
export default function GameList({
  games,
  onToggleFavorite,
  onDelete,
  emptyMessage = "No se encontraron juegos.",
}: GameListProps) {
  if (games.length === 0) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          py: 10,
          gap: 2,
        }}
      >
        <SentimentDissatisfiedIcon sx={{ fontSize: 64, color: "#8899a6" }} />
        <Typography variant="h6" sx={{ color: "#8899a6" }}>
          {emptyMessage}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(3, 1fr)",
          lg: "repeat(4, 1fr)",
        },
        gap: 3,
      }}
    >
      {games.map((game) => (
        <GameCard
          key={game.id}
          game={game}
          onToggleFavorite={onToggleFavorite}
          onDelete={onDelete}
        />
      ))}
    </Box>
  );
}
