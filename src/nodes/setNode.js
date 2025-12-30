import BaseNode from "./BaseNode";
import TuneIcon from "@mui/icons-material/Tune";
import { Typography } from "@mui/material";

export default function SetNode({ id }) {
  return (
    <BaseNode
      id={id}
      title="Set"
      inputs={["input"]}
      outputs={["output"]}
    >
      <TuneIcon sx={{ color: "#38bdf8" }} />
      <Typography fontWeight={600}>Set</Typography>
    </BaseNode>
  );
}
