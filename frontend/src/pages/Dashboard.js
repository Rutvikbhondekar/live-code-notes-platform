import React, { useEffect, useState } from "react";
import { getNotes, createNote } from "../services/api";

function Dashboard() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const res = await getNotes();
      setNotes(res.data);
    } catch (err) {
      alert("Failed to load notes. Are you logged in?");
    }
  };

  const handleCreate = async () => {
    const title = prompt("Enter note title");
    if (!title) return;

    try {
      await createNote({ title });
      loadNotes();
    } catch (err) {
      alert("Failed to create note");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Notes</h2>

      <button style={styles.createBtn} onClick={handleCreate}>
        + New Note
      </button>

      <div style={{ marginTop: 20 }}>
        {notes.map((note) => (
          <div
            key={note._id}
            style={styles.card}
            onClick={() => (window.location.href = `/editor/${note._id}`)}
          >
            {note.title}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: 15,
    marginBottom: 10,
    background: "#f2f2f2",
    borderRadius: 5,
    cursor: "pointer"
  },
  createBtn: {
    padding: "10px 15px",
    background: "#000",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    borderRadius: 5
  }
};

export default Dashboard;
