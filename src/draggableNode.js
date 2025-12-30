import { Box, Typography } from "@mui/material";

export const DraggableNode = ({ type, label, icon }) => {
  const onDragStart = (e) => {
    e.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify({ nodeType: type })
    );
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <Box
      draggable
      onDragStart={onDragStart}
      sx={{
        width: 56,
        height: 56,
        borderRadius: 3,
        background: "rgba(148,163,184,0.12)",
        border: "1px solid rgba(148,163,184,0.2)",
        cursor: "grab",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 0.5,
        transition: "all 0.2s ease",
        "&:hover": {
          background: "rgba(148,163,184,0.2)",
          transform: "translateY(-2px)",
        },
      }}
    >
      {icon}
      <Typography variant="caption" sx={{ fontSize: 10 }}>
        {label}
      </Typography>
    </Box>
  );
};
