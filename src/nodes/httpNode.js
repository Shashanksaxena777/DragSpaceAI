import BaseNode from "./BaseNode";
import HttpIcon from "@mui/icons-material/Http";
import { Typography } from "@mui/material";

export default function HTTPNode({ id }) {
  return (
    <BaseNode
      id={id}
      title="HTTP Request"
      inputs={["input"]}
      outputs={["response"]}
    >
      <HttpIcon sx={{ color: "#38bdf8" }} />
      <Typography fontWeight={600}>HTTP</Typography>
    </BaseNode>
  );
}
