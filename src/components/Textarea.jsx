import React from "react";

export const Textarea = ({ value, onChange }) => {
  return (
    <textarea
      cols="30"
      rows="10"
      placeholder="Tuliskan catatanmu disini..."
      className="note-input__title"
      value={value}
      onChange={onChange}
    ></textarea>
  );
};
