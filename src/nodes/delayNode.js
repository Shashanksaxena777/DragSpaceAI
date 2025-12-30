import BaseNode from "./BaseNode";
import HourglassBottomIcon from "@mui/icons-material/HourglassBottom";
import { Typography } from "@mui/material";

export default function DelayNode({ id }) {
  return (
    <BaseNode
      id={id}
      title="Delay"
      inputs={["input"]}
      outputs={["output"]}
    >
      <HourglassBottomIcon sx={{ color: "#a78bfa" }} />
      <Typography fontWeight={600}>Delay</Typography>
    </BaseNode>
  );
}
