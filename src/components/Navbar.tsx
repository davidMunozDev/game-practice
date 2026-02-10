"use client";

import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import HomeIcon from "@mui/icons-material/Home";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { useRouter, usePathname } from "next/navigation";

/** Opciones del menú de navegación */
const NAV_ITEMS = [
  { label: "Inicio", path: "/", icon: <HomeIcon /> },
  { label: "Favoritos", path: "/favorites", icon: <FavoriteIcon /> },
  { label: "Añadir juego", path: "/games/new", icon: <AddCircleIcon /> },
];

/**
 * Barra de navegación principal de la aplicación.
 * Responsive: en pantallas pequeñas muestra un drawer lateral.
 */
export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavigate = (path: string) => {
    router.push(path);
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          bgcolor: "#1a2332",
          borderBottom: "1px solid rgba(124, 77, 255, 0.2)",
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.3)",
        }}
      >
        <Toolbar
          sx={{
            maxWidth: "1400px",
            width: "100%",
            mx: "auto",
            px: { xs: 2, sm: 3 },
          }}
        >
          {/* Logo */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
              mr: 4,
            }}
            onClick={() => router.push("/")}
          >
            <SportsEsportsIcon sx={{ fontSize: 32, color: "#7c4dff" }} />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                background: "linear-gradient(135deg, #7c4dff, #00e5ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.5px",
              }}
            >
              GameVault
            </Typography>
          </Box>

          {/* Navegación desktop */}
          {!isMobile && (
            <Box sx={{ display: "flex", gap: 1, flexGrow: 1 }}>
              {NAV_ITEMS.map((item) => (
                <Button
                  key={item.path}
                  startIcon={item.icon}
                  onClick={() => handleNavigate(item.path)}
                  sx={{
                    color: pathname === item.path ? "#7c4dff" : "#8899a6",
                    fontWeight: pathname === item.path ? 700 : 500,
                    "&:hover": {
                      color: "#7c4dff",
                      bgcolor: "rgba(124, 77, 255, 0.08)",
                    },
                    borderRadius: 2,
                    px: 2,
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Botón menú móvil */}
          {isMobile && <Box sx={{ flexGrow: 1 }} />}
          {isMobile && (
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{ color: "#e8eaed" }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Drawer móvil */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            bgcolor: "#1a2332",
            color: "#e8eaed",
            width: 260,
            borderLeft: "1px solid rgba(124, 77, 255, 0.2)",
          },
        }}
      >
        <Box sx={{ p: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <SportsEsportsIcon sx={{ color: "#7c4dff" }} />
          <Typography variant="h6" sx={{ fontWeight: 800, color: "#7c4dff" }}>
            GameVault
          </Typography>
        </Box>
        <List>
          {NAV_ITEMS.map((item) => (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                onClick={() => handleNavigate(item.path)}
                selected={pathname === item.path}
                sx={{
                  "&.Mui-selected": {
                    bgcolor: "rgba(124, 77, 255, 0.15)",
                    color: "#7c4dff",
                  },
                  "&:hover": {
                    bgcolor: "rgba(124, 77, 255, 0.08)",
                  },
                }}
              >
                <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
}
