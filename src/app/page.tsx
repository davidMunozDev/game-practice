"use client";

import { useState, useEffect, useMemo } from "react";
import { Game } from "@/types/game";
import GameList from "@/components/GameList";
import GameFilters from "@/components/GameFilters";
import ConfirmDialog from "@/components/ConfirmDialog";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Typography, Box, Button, Snackbar, Alert } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useRouter } from "next/navigation";

/**
 * Página de inicio: muestra toda la colección de juegos
 * con filtros por búsqueda, género y plataforma.
 */
export default function HomePage() {
  const router = useRouter();
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [platform, setPlatform] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  /** Carga los juegos desde la API */
  const fetchGames = async () => {
    try {
      const res = await fetch("/api/games");
      const data = await res.json();
      // Validar que data sea un array
      if (Array.isArray(data)) {
        setGames(data);
      } else {
        setGames([]);
        setSnackbar({
          open: true,
          message: "Error al cargar los juegos",
          severity: "error",
        });
      }
    } catch {
      setGames([]);
      setSnackbar({
        open: true,
        message: "Error al cargar los juegos",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  /** Filtra los juegos según los criterios del usuario */
  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchSearch = game.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchGenre = !genre || game.genre === genre;
      const matchPlatform = !platform || game.platform === platform;
      return matchSearch && matchGenre && matchPlatform;
    });
  }, [games, search, genre, platform]);

  /** Alterna el estado favorito de un juego */
  const handleToggleFavorite = async (id: number, favorite: boolean) => {
    try {
      const res = await fetch(`/api/games/${id}/favorite`, {
        method: "PATCH",
      });
      if (res.ok) {
        setGames((prev) =>
          prev.map((g) => (g.id === id ? { ...g, favorite: !favorite } : g)),
        );
      }
    } catch {
      setSnackbar({
        open: true,
        message: "Error al actualizar favorito",
        severity: "error",
      });
    }
  };

  /** Elimina un juego tras confirmación */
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

  if (loading) return <LoadingSpinner message="Cargando tu colección..." />;

  return (
    <>
      {/* Encabezado */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 4,
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{ fontWeight: 800, color: "#e8eaed", mb: 0.5 }}
          >
            Mi Colección
          </Typography>
          <Typography variant="body2" sx={{ color: "#8899a6" }}>
            {games.length} {games.length === 1 ? "juego" : "juegos"} en tu
            biblioteca
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => router.push("/games/new")}
          sx={{
            bgcolor: "#7c4dff",
            "&:hover": { bgcolor: "#651fff" },
            fontWeight: 600,
            borderRadius: 2,
            px: 3,
          }}
        >
          Añadir juego
        </Button>
      </Box>

      {/* Filtros */}
      <GameFilters
        search={search}
        genre={genre}
        platform={platform}
        onSearchChange={setSearch}
        onGenreChange={setGenre}
        onPlatformChange={setPlatform}
      />

      {/* Lista de juegos */}
      <GameList
        games={filteredGames}
        onToggleFavorite={handleToggleFavorite}
        onDelete={(id) => setDeleteId(id)}
        emptyMessage={
          search || genre || platform
            ? "No se encontraron juegos con esos filtros."
            : "Tu colección está vacía. ¡Añade tu primer juego!"
        }
      />

      {/* Diálogo de confirmación de eliminación */}
      <ConfirmDialog
        open={deleteId !== null}
        title="Eliminar juego"
        message="¿Estás seguro de que quieres eliminar este juego de tu colección? Esta acción no se puede deshacer."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />

      {/* Notificaciones */}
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
