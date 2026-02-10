"use client";

import { Box, TextField, MenuItem, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { GENRES, PLATFORMS } from "@/types/game";

interface GameFiltersProps {
  search: string;
  genre: string;
  platform: string;
  onSearchChange: (value: string) => void;
  onGenreChange: (value: string) => void;
  onPlatformChange: (value: string) => void;
}

/**
 * Componente de filtros para buscar juegos por texto, género y plataforma.
 */
export default function GameFilters({
  search,
  genre,
  platform,
  onSearchChange,
  onGenreChange,
  onPlatformChange,
}: GameFiltersProps) {
  const inputStyles = {
    "& .MuiOutlinedInput-root": {
      color: "#e8eaed",
      bgcolor: "#1a2332",
      borderRadius: 2,
      "& fieldset": { borderColor: "rgba(136, 153, 166, 0.2)" },
      "&:hover fieldset": { borderColor: "#7c4dff" },
      "&.Mui-focused fieldset": { borderColor: "#7c4dff" },
    },
    "& .MuiInputLabel-root": { color: "#8899a6" },
    "& .MuiInputLabel-root.Mui-focused": { color: "#7c4dff" },
    "& .MuiSvgIcon-root": { color: "#8899a6" },
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        mb: 4,
      }}
    >
      {/* Búsqueda por texto */}
      <TextField
        placeholder="Buscar juegos..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        size="small"
        sx={{ ...inputStyles, flex: 2 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "#8899a6" }} />
            </InputAdornment>
          ),
        }}
      />

      {/* Filtro por género */}
      <TextField
        select
        label="Género"
        value={genre}
        onChange={(e) => onGenreChange(e.target.value)}
        size="small"
        sx={{ ...inputStyles, minWidth: 160 }}
      >
        <MenuItem value="">Todos</MenuItem>
        {GENRES.map((g) => (
          <MenuItem key={g} value={g}>
            {g}
          </MenuItem>
        ))}
      </TextField>

      {/* Filtro por plataforma */}
      <TextField
        select
        label="Plataforma"
        value={platform}
        onChange={(e) => onPlatformChange(e.target.value)}
        size="small"
        sx={{ ...inputStyles, minWidth: 180 }}
      >
        <MenuItem value="">Todas</MenuItem>
        {PLATFORMS.map((p) => (
          <MenuItem key={p} value={p}>
            {p}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
}
