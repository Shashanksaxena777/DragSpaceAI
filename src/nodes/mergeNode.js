import BaseNode from "./BaseNode";
import MergeIcon from "@mui/icons-material/Merge";
import { Typography } from "@mui/material";

export default function MergeNode({ id }) {
  return (
    <BaseNode
      id={id}
      title="Merge"
      inputs={["input1", "input2"]}
      outputs={["output"]}
    >
      <MergeIcon sx={{ color: "#22c55e" }} />
      <Typography fontWeight={600}>Merge</Typography>
    </BaseNode>
  );
}
