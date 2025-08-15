import React, { useState } from "react";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import { Button } from "./Button";

export const NoteForm = ({ addNote }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [charLimit, setCharLimit] = useState(50);

  const changeTitle = (e) => {
    const maxInput = 50;
    const valueInput = e.target.value;

    if (valueInput.length <= maxInput) {
      setTitle(valueInput);
    }

    const titleLength = e.target.value.length;
    if (titleLength >= 50) {
      return setCharLimit(0);
    }
    return setCharLimit(50 - titleLength);
  };

  const changeBody = (e) => {
    setBody(e.target.value);
  };

  const submitData = (e) => {
    e.preventDefault();
    addNote({ title, body });

    setTitle("");
    setBody("");
  };

  return (
    <div className="note-app__body">
      <div className="note-input">
        <h2>Buat Catatan</h2>
        <p className="note-input__title__char-limit">
          Sisa karakter: {charLimit}
        </p>
        <div className="note-input__body">
          <form onSubmit={submitData}>
            <Input
              className="note-input__title"
              value={title}
              onChange={changeTitle}
              placeholder="Ini judul..."
            />
            <Textarea
              value={body}
              onChange={changeBody}
              className="note-input__body"
            />
            <Button className="note-input">Buat</Button>
          </form>
        </div>
      </div>
    </div>
  );
};
