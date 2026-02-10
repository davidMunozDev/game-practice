"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Game } from "@/types/game";
import LoadingSpinner from "@/components/LoadingSpinner";
import {
  Box,
  Typography,
  Chip,
  Button,
  IconButton,
  Paper,
  Tooltip,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import CategoryIcon from "@mui/icons-material/Category";
import ConfirmDialog from "@/components/ConfirmDialog";

/** Imagen por defecto */
const DEFAULT_COVER =
  "https://via.placeholder.com/600x800/1a2332/7c4dff?text=Sin+Car%C3%A1tula";

/**
 * Página de detalles de un juego individual.
 * Muestra toda la información ampliada, carátula y acciones.
 */
export default function GameDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteOpen, setDeleteOpen] = useState(false);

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

  /** Alterna favorito */
  const handleToggleFavorite = async () => {
    if (!game) return;
    const res = await fetch(`/api/games/${game.id}/favorite`, {
      method: "PATCH",
    });
    if (res.ok) {
      setGame((prev) => (prev ? { ...prev, favorite: !prev.favorite } : prev));
    }
  };

  /** Eliminar juego */
  const handleDelete = async () => {
    if (!game) return;
    const res = await fetch(`/api/games/${game.id}`, { method: "DELETE" });
    if (res.ok) {
      router.push("/");
    }
  };

  if (loading)
    return <LoadingSpinner message="Cargando detalles del juego..." />;
  if (!game) return null;

  return (
    <>
      {/* Botón volver */}
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => router.push("/")}
        sx={{
          color: "#8899a6",
          mb: 3,
          "&:hover": { color: "#e8eaed", bgcolor: "rgba(136,153,166,0.08)" },
        }}
      >
        Volver a la colección
      </Button>

      <Paper
        elevation={0}
        sx={{
          bgcolor: "#1a2332",
          borderRadius: 3,
          border: "1px solid rgba(124, 77, 255, 0.15)",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          {/* Carátula */}
          <Box
            sx={{
              width: { xs: "100%", md: 350 },
              minHeight: { xs: 300, md: 460 },
              flexShrink: 0,
              background: `url(${game.coverUrl || DEFAULT_COVER}) center/cover no-repeat`,
            }}
          />

          {/* Información */}
          <Box sx={{ flex: 1, p: { xs: 3, md: 4 } }}>
            {/* Título y favorito */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                mb: 2,
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: "#e8eaed",
                  flex: 1,
                  mr: 2,
                  fontSize: { xs: "1.5rem", md: "2rem" },
                }}
              >
                {game.title}
              </Typography>

              <Tooltip
                title={
                  game.favorite ? "Quitar de favoritos" : "Añadir a favoritos"
                }
              >
                <IconButton
                  onClick={handleToggleFavorite}
                  sx={{
                    color: game.favorite ? "#ff5252" : "#8899a6",
                    "&:hover": { color: "#ff5252" },
                  }}
                >
                  {game.favorite ? (
                    <FavoriteIcon sx={{ fontSize: 32 }} />
                  ) : (
                    <FavoriteBorderIcon sx={{ fontSize: 32 }} />
                  )}
                </IconButton>
              </Tooltip>
            </Box>

            {/* Chips informativos */}
            <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mb: 3 }}>
              <Chip
                icon={
                  <SportsEsportsIcon sx={{ color: "#b388ff !important" }} />
                }
                label={game.platform}
                sx={{
                  bgcolor: "rgba(124, 77, 255, 0.2)",
                  color: "#b388ff",
                  fontWeight: 600,
                }}
              />
              <Chip
                icon={<CategoryIcon sx={{ color: "#00e5ff !important" }} />}
                label={game.genre}
                sx={{
                  bgcolor: "rgba(0, 229, 255, 0.15)",
                  color: "#00e5ff",
                  fontWeight: 600,
                }}
              />
              <Chip
                icon={
                  <CalendarTodayIcon sx={{ color: "#8899a6 !important" }} />
                }
                label={new Date(game.releaseDate).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
                sx={{
                  bgcolor: "rgba(136, 153, 166, 0.15)",
                  color: "#8899a6",
                  fontWeight: 600,
                }}
              />
            </Box>

            {/* Descripción */}
            {game.description && (
              <Box sx={{ mb: 4 }}>
                <Typography
                  variant="subtitle2"
                  sx={{ color: "#7c4dff", fontWeight: 700, mb: 1 }}
                >
                  Descripción
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: "#b0bec5", lineHeight: 1.8 }}
                >
                  {game.description}
                </Typography>
              </Box>
            )}

            {/* Acciones */}
            <Box sx={{ display: "flex", gap: 2, mt: "auto" }}>
              <Button
                variant="contained"
                startIcon={<EditIcon />}
                onClick={() => router.push(`/games/${game.id}/edit`)}
                sx={{
                  bgcolor: "#7c4dff",
                  "&:hover": { bgcolor: "#651fff" },
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              >
                Editar
              </Button>
              <Button
                variant="outlined"
                startIcon={<DeleteIcon />}
                onClick={() => setDeleteOpen(true)}
                sx={{
                  color: "#ff5252",
                  borderColor: "#ff5252",
                  "&:hover": {
                    bgcolor: "rgba(255, 82, 82, 0.08)",
                    borderColor: "#ff5252",
                  },
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              >
                Eliminar
              </Button>
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Diálogo de confirmación */}
      <ConfirmDialog
        open={deleteOpen}
        title="Eliminar juego"
        message={`¿Estás seguro de que quieres eliminar "${game.title}" de tu colección?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}
