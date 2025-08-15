import { useState } from "react";
import { Header } from "./components/Header";
import { NoteForm } from "./components/NoteForm";
import { NoteList } from "./components/NoteList";
import { getInitialData } from "./utils";

function App() {
  const [data, setData] = useState(getInitialData);
  const [searchNote, setSearchNote] = useState("");

  // add new note
  const addNote = ({ title, body }) => {
    setData([
      ...data,
      {
        id: +new Date(),
        title,
        body,
        archived: false,
        createdAt: new Date().toDateString(),
      },
    ]);
  };

  const deleteNote = (id) => {
    setData(data.filter((itemData) => itemData.id !== id));
  };

  const handleSearchNote = (search) => {
    setSearchNote(search);
  };

  const archiveNote = (id) => {
    let filteredNote = data.map((note) => {
      if (note.id === id) {
        note.archived = !note.archived;
      }
      return note;
    });
    setData([...filteredNote]);
  };

  const dataNotes = data.filter((note) =>
    note.title.toLowerCase().includes(searchNote.toLowerCase())
  );

  let activeNotes = dataNotes.filter((note) => note.archived === false);
  let archiveNotes = dataNotes.filter((note) => note.archived === true);

  return (
    <div>
      <Header searchNote={searchNote} onSearch={handleSearchNote} />
      <div className="note-app__body">
        <NoteForm addNote={addNote} />
        <h2>Catatan Aktif</h2>
        <NoteList
          data={activeNotes}
          onDelete={deleteNote}
          onArchive={archiveNote}
        />
        <h2>Arsip</h2>
        <NoteList
          data={archiveNotes}
          onDelete={deleteNote}
          onArchive={archiveNote}
        />
      </div>
    </div>
  );
}

export default App;
