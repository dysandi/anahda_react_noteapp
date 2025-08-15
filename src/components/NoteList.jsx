import React from "react";
import { showFormattedDate } from "../utils";
import { NoteCard } from "./NoteCard";

export const NoteList = ({ data, onDelete, onArchive }) => {
  if (data.length === 0) {
    return <p className="notes-list__empty-message">Tidak ada catatan</p>;
  } else {
    return (
      <div className="notes-list">
        {data.map((note) => {
          return (
            <NoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              createdAt={showFormattedDate(note.createdAt)}
              body={note.body}
              onDelete={onDelete}
              onArchive={onArchive}
            />
          );
        })}
      </div>
    );
  }
};
