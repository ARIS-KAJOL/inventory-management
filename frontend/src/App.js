import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
    const [notes, setNotes] = useState([]);
    const [input, setInput] = useState("");

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        const res = await axios.get("http://localhost:5000/api/notes");
        setNotes(res.data);
    };

    const handleAddNote = async () => {
        if (input.trim()) {
            const res = await axios.post("http://localhost:5000/api/notes", 
              { content: input });
            // setNotes([...notes, res.data]);
             fetchNotes();
            setInput("");
        }
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>Simple Notes App</h1>
            <input 
                type="text" 
                value={input} 
                onChange={e => setInput(e.target.value)} 
                placeholder="Write a note..."
            />
            <button onClick={handleAddNote}>Add Note</button>
            <ul>
                {notes.map(note => (
                    <li key={note._id}>{note.content}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;
