"use client";

import { Game } from "@/types/game";
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Chip,
  Box,
  Tooltip,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useRouter } from "next/navigation";

/** Imagen por defecto cuando no hay carátula */
const DEFAULT_COVER =
  "https://via.placeholder.com/400x560/1a2332/7c4dff?text=Sin+Car%C3%A1tula";

interface GameCardProps {
  game: Game;
  onToggleFavorite: (id: number, favorite: boolean) => void;
  onDelete: (id: number) => void;
}

/**
 * Componente reutilizable que muestra la tarjeta de un juego
 * con su carátula, información básica y acciones (ver, editar, eliminar, favorito).
 */
export default function GameCard({
  game,
  onToggleFavorite,
  onDelete,
}: GameCardProps) {
  const router = useRouter();

  return (
    <Card
      className="card-hover"
      sx={{
        maxWidth: 345,
        width: "100%",
        bgcolor: "#1a2332",
        color: "#e8eaed",
        borderRadius: 3,
        overflow: "hidden",
        border: "1px solid rgba(124, 77, 255, 0.15)",
        display: "flex",
        flexDirection: "column",
        "&:hover": {
          borderColor: "rgba(124, 77, 255, 0.5)",
        },
      }}
    >
      {/* Carátula del juego */}
      <CardMedia
        component="img"
        height="200"
        image={game.coverUrl || DEFAULT_COVER}
        alt={game.title}
        sx={{
          height: 200,
          objectFit: "cover",
          cursor: "pointer",
        }}
        onClick={() => router.push(`/games/${game.id}`)}
      />

      {/* Contenido principal */}
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Typography
          gutterBottom
          variant="h6"
          component="div"
          sx={{
            color: "#e8eaed",
            fontWeight: 700,
            fontSize: "1rem",
            lineHeight: 1.3,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {game.title}
        </Typography>

        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1 }}>
          <Chip
            label={game.platform}
            size="small"
            sx={{
              bgcolor: "rgba(124, 77, 255, 0.2)",
              color: "#b388ff",
              fontWeight: 600,
              fontSize: "0.7rem",
            }}
          />
          <Chip
            label={game.genre}
            size="small"
            sx={{
              bgcolor: "rgba(0, 229, 255, 0.15)",
              color: "#00e5ff",
              fontWeight: 600,
              fontSize: "0.7rem",
            }}
          />
        </Box>

        <Typography
          variant="body2"
          sx={{ color: "#8899a6", mt: 1, fontSize: "0.8rem" }}
        >
          {new Date(game.releaseDate).toLocaleDateString("es-ES", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </Typography>
      </CardContent>

      {/* Acciones de la tarjeta */}
      <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 1.5 }}>
        <Box>
          <Tooltip title="Ver detalles">
            <IconButton
              size="small"
              onClick={() => router.push(`/games/${game.id}`)}
              sx={{ color: "#8899a6", "&:hover": { color: "#00e5ff" } }}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Editar">
            <IconButton
              size="small"
              onClick={() => router.push(`/games/${game.id}/edit`)}
              sx={{ color: "#8899a6", "&:hover": { color: "#7c4dff" } }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Eliminar">
            <IconButton
              size="small"
              onClick={() => onDelete(game.id!)}
              sx={{ color: "#8899a6", "&:hover": { color: "#ff5252" } }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>

        <Tooltip
          title={game.favorite ? "Quitar de favoritos" : "Añadir a favoritos"}
        >
          <IconButton
            onClick={() => onToggleFavorite(game.id!, game.favorite)}
            sx={{
              color: game.favorite ? "#ff5252" : "#8899a6",
              "&:hover": { color: "#ff5252" },
            }}
          >
            {game.favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
}
