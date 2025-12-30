import { Box, Paper, Typography, Divider, IconButton, Collapse } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

import InputIcon from "@mui/icons-material/Input";
import NotesIcon from "@mui/icons-material/Notes";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import OutputIcon from "@mui/icons-material/Output";
import HttpIcon from "@mui/icons-material/Http";
import HourglassBottomIcon from "@mui/icons-material/HourglassBottom";
import MergeIcon from "@mui/icons-material/Merge";
import TuneIcon from "@mui/icons-material/Tune";
import LinkIcon from "@mui/icons-material/Link";

import { DraggableNode } from "./draggableNode";
import { useState } from "react";

export const PipelineToolbar = () => {
    const [expanded, setExpanded] = useState(false);

    return (
        <Paper
            elevation={0}
            sx={{
                position: "fixed",
                left: 0,
                top: 0,
                width: 90,
                zIndex: 20,
                px: 1.5,
                py: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 1.5,
                backdropFilter: "blur(16px)",
                background:
                    "linear-gradient(180deg, rgba(2,6,23,0.9), rgba(2,6,23,0.75))",
                borderRight: "1px solid rgba(148,163,184,0.15)",
            }}
        >
            {/* HEADER */}
            <Typography
                variant="caption"
                sx={{
                    color: "#94a3b8",
                    fontWeight: 600,
                    letterSpacing: 1,
                }}
            >
                NODES
            </Typography>

            <Divider sx={{ width: "100%", my: 0.5 }} />

            <DraggableNode
                type="customInput"
                label="Input"
                icon={<InputIcon sx={{ color: "#38bdf8" }} />}
            />

            <DraggableNode
                type="text"
                label="Text"
                icon={<NotesIcon sx={{ color: "#a78bfa" }} />}
            />

            <DraggableNode
                type="llm"
                label="AI"
                icon={<SmartToyIcon sx={{ color: "#22c55e" }} />}
            />

            <DraggableNode
                type="customOutput"
                label="Output"
                icon={<OutputIcon sx={{ color: "#facc15" }} />}
            />

            {/* TOGGLE BUTTON */}
            <IconButton
                size="small"
                onClick={() => setExpanded((prev) => !prev)}
                sx={{
                    color: "#94a3b8",
                    mt: 0.5,
                    "&:hover": { color: "#e5e7eb" },
                }}
            >
                {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </IconButton>

            {/* COLLAPSIBLE SECTION */}
            <Collapse in={expanded} timeout="auto" unmountOnExit>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 1.5,
                        mt: 1,
                    }}
                >
                    <DraggableNode
                        type="http"
                        label="HTTP"
                        icon={<HttpIcon sx={{ color: "#38bdf8" }} />}
                    />

                    <DraggableNode
                        type="delay"
                        label="Delay"
                        icon={<HourglassBottomIcon sx={{ color: "#a78bfa" }} />}
                    />

                    <DraggableNode
                        type="merge"
                        label="Merge"
                        icon={<MergeIcon sx={{ color: "#22c55e" }} />}
                    />

                    <DraggableNode
                        type="set"
                        label="Set"
                        icon={<TuneIcon sx={{ color: "#38bdf8" }} />}
                    />

                    <DraggableNode
                        type="webhook"
                        label="Webhook"
                        icon={<LinkIcon sx={{ color: "#f97316" }} />}
                    />
                </Box>
            </Collapse>
        </Paper>
    );
};
