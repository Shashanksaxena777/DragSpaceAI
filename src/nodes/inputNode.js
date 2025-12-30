import { useState } from "react";
import { TextField, Select, MenuItem } from "@mui/material";
import BaseNode from "./BaseNode";
import { useStore } from "../store";

export default function InputNode({ id, data }) {
  const updateNodeField = useStore(state => state.updateNodeField);

  const [currName, setCurrName] = useState(data?.inputName || "");
  const [inputType, setInputType] = useState(data?.inputType || "Text");

  const onNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, "inputName", e.target.value);
  };

  const onTypeChange = (e) => {
    setInputType(e.target.value);
    updateNodeField(id, "inputType", e.target.value);
  };

  return (
    <BaseNode id={id}  title="Input" outputs={["value"]}>
      <TextField
        size="small"
        label="Name"
        value={currName}
        onChange={onNameChange}
        fullWidth
        sx={{ mb: 1 }}
      />
      <Select size="small" value={inputType} onChange={onTypeChange} fullWidth>
        <MenuItem value="Text">Text</MenuItem>
        <MenuItem value="File">File</MenuItem>
      </Select>
    </BaseNode>
  );
}
