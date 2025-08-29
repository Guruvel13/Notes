import React, { useEffect, useState } from "react";
import api from "../api";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);

  const fetchNotes = async () => {
    const res = await api.get("/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAddOrUpdate = async (noteData) => {
    if (editingNote) {
      await api.put(`/notes/${editingNote._id}`, noteData);
      setEditingNote(null);
    } else {
      await api.post("/notes", noteData);
    }
    fetchNotes();
  };

  const handleDelete = async (id) => {
    await api.delete(`/notes/${id}`);
    fetchNotes();
  };

  return (
    <div>
      <NoteForm onSubmit={handleAddOrUpdate} editingNote={editingNote} />
      <div className="notes-grid">
        {notes.map((note) => (
          <NoteCard
            key={note._id}
            note={note}
            onDelete={handleDelete}
            onEdit={setEditingNote}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
