import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { io } from "socket.io-client";
import { getNoteById, updateNote } from "../services/api";

// Connect to backend socket server
const socket = io("http://localhost:5000");

function EditorPage() {
  const { id } = useParams();
  const [value, setValue] = useState("");

  useEffect(() => {
    // Load existing note content from backend
    const loadNote = async () => {
      try {
        const res = await getNoteById(id);
        setValue(res.data.content || "");
      } catch (err) {
        alert("Failed to load note");
      }
    };

    loadNote();

    // Join socket room for this note
    socket.emit("join-note", { noteId: id });

    // Listen for live updates from other users
    socket.on("code-sync", ({ content }) => {
      setValue(content);
    });

    return () => {
      socket.off("code-sync");
    };
  }, [id]);

  const handleChange = (val) => {
    setValue(val);

    // Send update to backend (socket)
    socket.emit("code-update", { noteId: id, content: val });

    // Save update to database
    updateNote(id, { content: val }).catch(() => {});
  };

  return (
    <div>
      <h3 style={{ padding: 10 }}>Live Code Editor</h3>

      <Editor
        height="90vh"
        language="javascript"
        value={value}
        onChange={handleChange}
        theme="vs-dark"
      />
    </div>
  );
}

export default EditorPage;
