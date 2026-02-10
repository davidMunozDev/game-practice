"use client";

import { useState, useEffect } from "react";
import { Game } from "@/types/game";
import GameList from "@/components/GameList";
import ConfirmDialog from "@/components/ConfirmDialog";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Typography, Box, Snackbar, Alert } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";

/**
 * Página de juegos favoritos.
 * Muestra únicamente los juegos marcados como favoritos.
 */
export default function FavoritesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  /** Carga solo los juegos favoritos */
  const fetchFavorites = async () => {
    try {
      const res = await fetch("/api/games");
      const data: Game[] = await res.json();
      // Validar que data sea un array
      if (Array.isArray(data)) {
        setGames(data.filter((g) => g.favorite));
      } else {
        setGames([]);
        setSnackbar({
          open: true,
          message: "Error al cargar favoritos",
          severity: "error",
        });
      }
    } catch {
      setGames([]);
      setSnackbar({
        open: true,
        message: "Error al cargar favoritos",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  /** Quitar de favoritos */
  const handleToggleFavorite = async (id: number) => {
    try {
      const res = await fetch(`/api/games/${id}/favorite`, { method: "PATCH" });
      if (res.ok) {
        setGames((prev) => prev.filter((g) => g.id !== id));
        setSnackbar({
          open: true,
          message: "Juego eliminado de favoritos",
          severity: "success",
        });
      }
    } catch {
      setSnackbar({
        open: true,
        message: "Error al actualizar favorito",
        severity: "error",
      });
    }
  };

  /** Eliminar juego */
  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`/api/games/${deleteId}`, { method: "DELETE" });
      if (res.ok) {
        setGames((prev) => prev.filter((g) => g.id !== deleteId));
        setSnackbar({
          open: true,
          message: "Juego eliminado correctamente",
          severity: "success",
        });
      }
    } catch {
      setSnackbar({
        open: true,
        message: "Error al eliminar el juego",
        severity: "error",
      });
    } finally {
      setDeleteId(null);
    }
  };

  if (loading) return <LoadingSpinner message="Cargando tus favoritos..." />;

  return (
    <>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 4 }}>
        <FavoriteIcon sx={{ color: "#ff5252", fontSize: 32 }} />
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: "#e8eaed" }}>
            Mis Favoritos
          </Typography>
          <Typography variant="body2" sx={{ color: "#8899a6" }}>
            {games.length}{" "}
            {games.length === 1 ? "juego favorito" : "juegos favoritos"}
          </Typography>
        </Box>
      </Box>

      <GameList
        games={games}
        onToggleFavorite={handleToggleFavorite}
        onDelete={(id) => setDeleteId(id)}
        emptyMessage="No tienes juegos favoritos aún. ¡Marca algunos desde tu colección!"
      />

      <ConfirmDialog
        open={deleteId !== null}
        title="Eliminar juego"
        message="¿Estás seguro de que quieres eliminar este juego de tu colección?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
