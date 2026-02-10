"use client";

import { Box, CircularProgress, Typography } from "@mui/material";

/**
 * Spinner de carga reutilizable para estados de loading.
 */
export default function LoadingSpinner({
  message = "Cargando...",
}: {
  message?: string;
}) {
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
      <CircularProgress sx={{ color: "#7c4dff" }} />
      <Typography sx={{ color: "#8899a6" }}>{message}</Typography>
    </Box>
  );
}
