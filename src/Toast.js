import { Snackbar, Alert } from "@mui/material";

export const Toast = ({ toast, onClose }) => {
  return (
    <Snackbar
      open={toast.open}
      autoHideDuration={4000}
      onClose={onClose}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <Alert
        onClose={onClose}
        severity={toast.severity}
        variant="filled"
        sx={{
          borderRadius: 2,
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          fontWeight: 500,
        }}
      >
        {toast.message}
      </Alert>
    </Snackbar>
  );
};
