"use client";

import { Box, Typography, Button } from "@mui/material";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import HomeIcon from "@mui/icons-material/Home";
import { useRouter } from "next/navigation";

/**
 * Página 404 personalizada.
 * Se muestra cuando el usuario accede a una ruta no válida.
 */
export default function NotFound() {
  const router = useRouter();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        textAlign: "center",
        gap: 3,
      }}
    >
      <SportsEsportsIcon
        sx={{ fontSize: 80, color: "#7c4dff", opacity: 0.5 }}
      />
      <Typography
        variant="h1"
        sx={{
          fontWeight: 900,
          fontSize: { xs: "4rem", md: "6rem" },
          background: "linear-gradient(135deg, #7c4dff, #00e5ff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        404
      </Typography>
      <Typography variant="h5" sx={{ color: "#8899a6", fontWeight: 600 }}>
        Página no encontrada
      </Typography>
      <Typography variant="body1" sx={{ color: "#8899a6", maxWidth: 400 }}>
        La página que buscas no existe o ha sido movida. Vuelve a tu colección
        para seguir explorando.
      </Typography>
      <Button
        variant="contained"
        startIcon={<HomeIcon />}
        onClick={() => router.push("/")}
        sx={{
          bgcolor: "#7c4dff",
          "&:hover": { bgcolor: "#651fff" },
          fontWeight: 600,
          borderRadius: 2,
          px: 4,
          py: 1.5,
          mt: 2,
        }}
      >
        Volver al inicio
      </Button>
    </Box>
  );
}
