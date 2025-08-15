import React from "react";
import { SearchNote } from "./SearchNote";

export const Header = ({ searchNote, onSearch }) => {
  return (
    <div className="note-app__header">
      <h1>NoteApp</h1>
      <SearchNote searchNote={searchNote} onSearch={onSearch} />
    </div>
  );
};
