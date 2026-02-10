"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Game } from "@/types/game";
import GameForm from "@/components/GameForm";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Typography, Box } from "@mui/material";

/**
 * Página de edición de un juego existente.
 * Carga los datos actuales y muestra el formulario prellenado.
 */
export default function EditGamePage() {
  const params = useParams();
  const router = useRouter();
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const res = await fetch(`/api/games/${params.id}`);
        if (!res.ok) {
          router.push("/not-found");
          return;
        }
        const data = await res.json();
        setGame(data);
      } catch {
        router.push("/not-found");
      } finally {
        setLoading(false);
      }
    };
    fetchGame();
  }, [params.id, router]);

  /** Envía los datos actualizados */
  const handleSubmit = async (gameData: Omit<Game, "id">) => {
    const res = await fetch(`/api/games/${params.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...gameData, id: Number(params.id) }),
    });
    if (res.ok) {
      router.push(`/games/${params.id}`);
    }
  };

  if (loading) return <LoadingSpinner message="Cargando datos del juego..." />;

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, color: "#e8eaed", mb: 1 }}
        >
          Editar juego
        </Typography>
        <Typography variant="body2" sx={{ color: "#8899a6" }}>
          Modifica los datos de &quot;{game?.title}&quot; y guarda los cambios.
        </Typography>
      </Box>
      <GameForm initialData={game} onSubmit={handleSubmit} />
    </>
  );
}
