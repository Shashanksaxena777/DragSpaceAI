import { Box, Button, CircularProgress } from "@mui/material";
import { useStore } from "./store";
import { useToast } from "./useToast";
import { Toast } from "./Toast";
import { useState } from "react";

export const SubmitButton = () => {
  const { nodes, edges } = useStore((state) => ({
    nodes: state.nodes,
    edges: state.edges,
  }));

  const { toast, showToast, closeToast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await res.json();

      showToast(
        `Nodes: ${data.num_nodes}, Edges: ${data.num_edges}, DAG: ${
          data.is_dag ? "YES" : "NO"
        }`,
        data.is_dag ? "success" : "warning"
      );
    } catch (err) {
      showToast("Backend error. Is FastAPI running?", "error");
    } finally {
      setTimeout(() => setLoading(false), 400); 
    }
  };

  return (
    <>
      <Box
        sx={{
          position: "fixed",
          bottom: 0,
          left: 90,
          right: 0,
          py: 2,
          display: "flex",
          justifyContent: "center",
          backdropFilter: "blur(12px)",
          background:
            "linear-gradient(180deg, rgba(2,6,23,0.6), rgba(2,6,23,0.9))",
          borderTop: "1px solid rgba(148,163,184,0.15)",
        }}
      >
        <Button
          size="large"
          variant="contained"
          disabled={loading}
          onClick={handleSubmit}
          sx={{
            minWidth: 180,
            fontWeight: 600,
            transition: "all 0.2s ease",
            transform: loading ? "scale(0.96)" : "scale(1)",
            boxShadow: loading
              ? "0 6px 16px rgba(0,0,0,0.4)"
              : "0 10px 30px rgba(56,189,248,0.35)",
          }}
        >
          {loading ? (
            <>
              <CircularProgress
                size={20}
                sx={{ color: "#fff", mr: 1 }}
              />
              Running…
            </>
          ) : (
            "Run Pipeline"
          )}
        </Button>
      </Box>

      <Toast toast={toast} onClose={closeToast} />
    </>
  );
};
