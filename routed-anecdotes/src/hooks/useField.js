import { useState } from "react";
export function useField(typeName) {
  const [value, setValue] = useState("");

  function onChange(e) {
    setValue(e.target.value);
  }

  function reset() {
    setValue("");
  }
  return {
    type: typeName,
    value,
    onChange,
    reset,
  };
}
