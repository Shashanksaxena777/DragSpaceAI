// src/nodes/outputNode.js

import { useState } from "react";
import { TextField, Select, MenuItem } from "@mui/material";
import BaseNode from "./BaseNode";
import { useStore } from "../store";

export default function OutputNode({ id, data }) {
  const updateNodeField = useStore(state => state.updateNodeField);

  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );
  const [outputType, setOutputType] = useState(
    data?.outputType || "Text"
  );

  const onNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, "outputName", e.target.value);
  };

  const onTypeChange = (e) => {
    setOutputType(e.target.value);
    updateNodeField(id, "outputType", e.target.value);
  };

  return (
    <BaseNode id={id}  title="Output" inputs={["value"]}>
      <TextField
        size="small"
        fullWidth
        label="Name"
        value={currName}
        onChange={onNameChange}
        sx={{ mb: 1 }}
      />

      <Select
        size="small"
        fullWidth
        value={outputType}
        onChange={onTypeChange}
      >
        <MenuItem value="Text">Text</MenuItem>
        <MenuItem value="Image">Image</MenuItem>
      </Select>
    </BaseNode>
  );
}
