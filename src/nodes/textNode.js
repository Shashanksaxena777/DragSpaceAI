import { useState, useMemo } from "react";
import { TextField } from "@mui/material";
import BaseNode from "./BaseNode";
import { useStore } from "../store";

export default function TextNode({ id, data }) {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [text, setText] = useState(data?.text || "{{input}}");
  const variables = useMemo(() => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const matches = [...text.matchAll(regex)];
    return [...new Set(matches.map((m) => m[1]))];
  }, [text]);


  const lines = text.split("\n");

  const rows = Math.min(12, Math.max(3, lines.length));

  const longestLine = Math.max(...lines.map((l) => l.length), 0);
  const width = Math.min(420, Math.max(240, 200 + longestLine * 7));

  const onTextChange = (e) => {
    const value = e.target.value;
    setText(value);
    updateNodeField(id, "text", value);
  };

  return (
    <BaseNode
      id={id}
      title="Text"
      inputs={variables}
      outputs={["output"]}
      width={width}
    >
      <TextField
        multiline
        rows={rows}
        fullWidth
        value={text}
        onChange={onTextChange}
        placeholder="Type text with {{variables}}"
        variant="outlined"
        sx={{
          "& .MuiOutlinedInput-root": {
            fontSize: 14,
            background: "rgba(0,0,0,0.25)",
            color: "#fff",
          },
        }}
      />
    </BaseNode>
  );
}
