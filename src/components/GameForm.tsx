"use client";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Game,
  GENRES,
  PLATFORMS,
  gameSchema,
  GameFormData,
} from "@/types/game";
import { Box, TextField, Button, MenuItem, Paper, Grid } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter } from "next/navigation";

interface GameFormProps {
  /** Juego a editar (si es null, se trata de un alta nueva) */
  initialData?: Game | null;
  /** Callback que se ejecuta al enviar el formulario */
  onSubmit: (game: Omit<Game, "id">) => Promise<void>;
}

/**
 * Formulario reutilizable para crear o editar un juego.
 * Usa React Hook Form + Zod para la validación.
 */
export default function GameForm({ initialData, onSubmit }: GameFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GameFormData>({
    resolver: zodResolver(gameSchema),
    defaultValues: {
      title: "",
      platform: "",
      genre: "",
      releaseDate: "",
      coverUrl: "",
      description: "",
      favorite: false,
    },
    mode: "onTouched",
  });

  /** Carga los datos iniciales si se está editando */
  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title || "",
        platform: initialData.platform || "",
        genre: initialData.genre || "",
        releaseDate: initialData.releaseDate || "",
        coverUrl: initialData.coverUrl || "",
        description: initialData.description || "",
        favorite: initialData.favorite || false,
      });
    }
  }, [initialData, reset]);

  /** Envía el formulario tras validación de Zod */
  const onFormSubmit = async (data: GameFormData) => {
    setLoading(true);
    try {
      await onSubmit(data);
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = {
    "& .MuiOutlinedInput-root": {
      color: "#e8eaed",
      "& fieldset": { borderColor: "rgba(136, 153, 166, 0.3)" },
      "&:hover fieldset": { borderColor: "#7c4dff" },
      "&.Mui-focused fieldset": { borderColor: "#7c4dff" },
    },
    "& .MuiInputLabel-root": { color: "#8899a6" },
    "& .MuiInputLabel-root.Mui-focused": { color: "#7c4dff" },
    "& .MuiSvgIcon-root": { color: "#8899a6" },
    "& .MuiFormHelperText-root.Mui-error": { color: "#ff5252" },
  };

  return (
    <Paper
      elevation={0}
      sx={{
        bgcolor: "#1a2332",
        borderRadius: 3,
        p: { xs: 2, sm: 4 },
        border: "1px solid rgba(124, 77, 255, 0.15)",
      }}
    >
      <Box component="form" onSubmit={handleSubmit(onFormSubmit)} noValidate>
        <Grid container spacing={3}>
          {/* Título */}
          <Grid item xs={12}>
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Título del juego *"
                  error={!!errors.title}
                  helperText={errors.title?.message}
                  sx={inputStyles}
                />
              )}
            />
          </Grid>

          {/* Plataforma */}
          <Grid item xs={12} sm={6}>
            <Controller
              name="platform"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  select
                  label="Plataforma *"
                  error={!!errors.platform}
                  helperText={errors.platform?.message}
                  sx={inputStyles}
                >
                  {PLATFORMS.map((p) => (
                    <MenuItem key={p} value={p}>
                      {p}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Grid>

          {/* Género */}
          <Grid item xs={12} sm={6}>
            <Controller
              name="genre"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  select
                  label="Género *"
                  error={!!errors.genre}
                  helperText={errors.genre?.message}
                  sx={inputStyles}
                >
                  {GENRES.map((g) => (
                    <MenuItem key={g} value={g}>
                      {g}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Grid>

          {/* Fecha de lanzamiento */}
          <Grid item xs={12} sm={6}>
            <Controller
              name="releaseDate"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  type="date"
                  label="Fecha de lanzamiento *"
                  error={!!errors.releaseDate}
                  helperText={errors.releaseDate?.message}
                  InputLabelProps={{ shrink: true }}
                  sx={inputStyles}
                />
              )}
            />
          </Grid>

          {/* URL de carátula */}
          <Grid item xs={12} sm={6}>
            <Controller
              name="coverUrl"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="URL de la carátula (opcional)"
                  placeholder="https://ejemplo.com/imagen.jpg"
                  error={!!errors.coverUrl}
                  helperText={errors.coverUrl?.message}
                  sx={inputStyles}
                />
              )}
            />
          </Grid>

          {/* Descripción */}
          <Grid item xs={12}>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  multiline
                  rows={4}
                  label="Descripción (opcional)"
                  error={!!errors.description}
                  helperText={errors.description?.message}
                  sx={inputStyles}
                />
              )}
            />
          </Grid>

          {/* Botones */}
          <Grid item xs={12}>
            <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
              <Button
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={() => router.back()}
                sx={{
                  color: "#8899a6",
                  borderColor: "rgba(136, 153, 166, 0.3)",
                  "&:hover": {
                    borderColor: "#8899a6",
                    bgcolor: "rgba(136, 153, 166, 0.08)",
                  },
                }}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={loading}
                sx={{
                  bgcolor: "#7c4dff",
                  "&:hover": { bgcolor: "#651fff" },
                  fontWeight: 600,
                  px: 4,
                }}
              >
                {loading
                  ? "Guardando..."
                  : initialData
                    ? "Actualizar"
                    : "Crear juego"}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}
