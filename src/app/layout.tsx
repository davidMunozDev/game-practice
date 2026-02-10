import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Box } from "@mui/material";

export const metadata: Metadata = {
  title: "GameVault – Tu colección de videojuegos",
  description:
    "Gestiona tu colección de videojuegos: añade, edita, elimina y marca tus favoritos.",
};

/**
 * Layout principal de la aplicación.
 * Incluye la barra de navegación y el contenedor principal.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <Box
          component="main"
          sx={{
            maxWidth: "1400px",
            mx: "auto",
            px: { xs: 2, sm: 3, md: 4 },
            py: 4,
            minHeight: "calc(100vh - 64px)",
          }}
        >
          {children}
        </Box>
      </body>
    </html>
  );
}
