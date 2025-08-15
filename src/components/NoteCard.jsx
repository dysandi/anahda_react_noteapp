import React from "react";
import { Button } from "./Button";

export const NoteCard = ({
  id,
  title,
  createdAt,
  body,
  onDelete,
  onArchive,
}) => {
  return (
    <div className="note-item">
      <div className="note-item__content">
        <h3 className="note-item__title">{title}</h3>
        <p className="note-item__date">{createdAt}</p>
        <p className="note-item__body">{body}</p>
      </div>
      <div className="note-item__action">
        <Button
          className="note-item__delete-button"
          onClick={() => onDelete(id)}
        >
          Delete
        </Button>
        <Button
          className="note-item__archive-button"
          onClick={() => onArchive(id)}
        >
          Archive
        </Button>
      </div>
    </div>
  );
};
