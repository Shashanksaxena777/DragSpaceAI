import { Card, CardContent, Typography, Box, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Handle, Position } from "reactflow";
import { useStore } from "../store";

export default function BaseNode({
    title,
    inputs = [],
    outputs = [],
    children,
    width = 220,
    id, 
}) {
    const deleteNode = useStore((state) => state.deleteNode);
    console.log("BaseNode id:", id);


    return (
        <Card
            sx={{
                width,
                px: 2,
                py: 1.5,
                fontWeight: "bold",
                position: "relative",
                background: "rgba(99, 99, 99, 0.9)",
                backdropFilter: "blur(14px)",
                border: '4px solid rgba(199, 233, 255, 1)',
                boxShadow:
                    "0 10px 40px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)",
                display: "flex",
                flexDirection: "column",
                gap: 1,
                transition: "all 0.25s ease",
                "&:hover": {
                    boxShadow: "0 20px 60px rgba(0,0,0,0.9)",
                    transform: "translateY(-2px)",
                },
            }}
        >
            {/* DELETE BUTTON */}
            <IconButton
                size="small"
                onClick={() => deleteNode(id)}
                sx={{
                    position: "absolute",
                    top: 6,
                    right: 6,
                    color: "#e5e7eb",
                    background: "rgba(0,0,0,0.4)",
                    "&:hover": {
                        background: "rgba(239,68,68,0.9)",
                        color: "#fff",
                    },
                }}
            >
                <CloseIcon fontSize="small" />
            </IconButton>

            {/* HEADER */}
            <Box
                sx={{
                    px: 1.5,
                    py: 1,
                    borderBottom: "1px solid rgba(148,163,184,0.15)",
                    background:
                        "linear-gradient(90deg, rgba(56,189,248,0.15), transparent)",
                }}
            >
                <Typography variant="subtitle2" fontWeight="bold">
                    {title}
                </Typography>
            </Box>

            {/* INPUT HANDLES */}
            {inputs.map((input, index) => (
                <Handle
                    key={input}
                    type="target"
                    position={Position.Left}
                    id={input}
                    style={{
                        top: 80 + index * 30, // STACK VERTICALLY
                        width: 12,
                        height: 12,
                        background: "#fbfbfbff",
                        border: "none",
                    }}
                />
            ))}


            {/* OUTPUT HANDLES */}
            {outputs.map((output) => (
                <Handle
                    key={output}
                    type="source"
                    position={Position.Right}
                    id={output}
                    style={{
                        width: 12,
                        height: 12,
                        background: "#fbfbfbff",
                        border: "none",
                    }}
                />
            ))}

            <CardContent sx={{ p: 1 }}>{children}</CardContent>
        </Card>
    );
}
