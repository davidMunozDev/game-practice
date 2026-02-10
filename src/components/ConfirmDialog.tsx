"use client";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Diálogo de confirmación reutilizable (p.ej. para eliminar un juego).
 */
export default function ConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      PaperProps={{
        sx: {
          bgcolor: "#1a2332",
          color: "#e8eaed",
          border: "1px solid rgba(124, 77, 255, 0.2)",
          borderRadius: 3,
        },
      }}
    >
      <DialogTitle sx={{ fontWeight: 700 }}>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ color: "#8899a6" }}>
          {message}
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={onCancel}
          sx={{
            color: "#8899a6",
            "&:hover": { bgcolor: "rgba(136, 153, 166, 0.08)" },
          }}
        >
          Cancelar
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          sx={{
            bgcolor: "#ff5252",
            "&:hover": { bgcolor: "#d32f2f" },
            fontWeight: 600,
          }}
        >
          Eliminar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
