import BaseNode from "./BaseNode";
import LinkIcon from "@mui/icons-material/Link";
import { Typography } from "@mui/material";

export default function WebhookNode({ id }) {
  return (
    <BaseNode
      id={id}
      title="Webhook"
      outputs={["payload"]}
    >
      <LinkIcon sx={{ color: "#f97316" }} />
      <Typography fontWeight={600}>Webhook</Typography>
    </BaseNode>
  );
}
