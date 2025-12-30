// src/nodes/llmNode.js

import BaseNode from "./BaseNode";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import { Typography, Box } from "@mui/material";

export default function LLMNode({ id }) {
  return (
    <BaseNode
      id={id}               
      title="AI Agent"
      inputs={["system", "prompt"]}
      outputs={["response"]}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <SmartToyIcon sx={{ color: "#38bdf8" }} />
        <Typography fontWeight={600}>
          AI Agent
        </Typography>
      </Box>

      <Typography
        variant="caption"
        sx={{ opacity: 0.7, ml: 0.5 }}
      >
        Tools Agent
      </Typography>
    </BaseNode>
  );
}
