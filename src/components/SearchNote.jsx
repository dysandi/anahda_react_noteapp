import { Input } from "./Input";

export const SearchNote = ({ searchNote, onSearch }) => {
  const handleSearchNote = (e) => {
    onSearch(e.target.value);
  };

  return (
    <form>
      <Input
        className="note-search"
        placeholder="Cari judul..."
        value={searchNote}
        onChange={handleSearchNote}
      />
    </form>
  );
};
