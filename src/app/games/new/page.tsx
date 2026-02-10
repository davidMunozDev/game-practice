"use client";

import { useRouter } from "next/navigation";
import { Typography, Box } from "@mui/material";
import GameForm from "@/components/GameForm";
import { Game } from "@/types/game";

/**
 * Página para crear un nuevo juego en la colección.
 */
export default function NewGamePage() {
  const router = useRouter();

  const handleSubmit = async (gameData: Omit<Game, "id">) => {
    const res = await fetch("/api/games", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(gameData),
    });

    if (res.ok) {
      router.push("/");
    }
  };

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, color: "#e8eaed", mb: 1 }}
        >
          Añadir nuevo juego
        </Typography>
        <Typography variant="body2" sx={{ color: "#8899a6" }}>
          Completa el formulario para agregar un juego a tu colección.
        </Typography>
      </Box>
      <GameForm onSubmit={handleSubmit} />
    </>
  );
}
